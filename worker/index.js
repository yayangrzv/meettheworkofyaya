// Cloudflare Worker for Yaya's desk.
// - Serves the static Next.js export (./out) through the ASSETS binding.
// - /api/notes: visitors' sticky notes, stored in D1. The board keeps the 20 newest;
//   older notes drop off the board and wait for the weekly email digest.
// - /api/tracks?ids=a,b: song titles for the mixtape player, read from YouTube's public oEmbed
//   (no API key needed). Cached at the edge for a day.
// - scheduled(): sends the digest of notes that left the board, via Resend.
//
// Bindings (wrangler.jsonc): ASSETS, DB (D1), NOTES_TO (var).
// Secrets (Cloudflare dashboard): RESEND_API_KEY, TURNSTILE_SECRET (optional), IP_SALT (optional).

const BOARD_SIZE = 20;
const MAX_TEXT = 60;
const MAX_FROM = 20;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 3;
const COLORS = ["#fffdf7", "#f3ecd6", "#e6ecfb", "#f1efe9"];

// Short blocklist for obvious profanity (EN + ID). Matching is on whole words, case-insensitive.
const BLOCKED = [
  "fuck", "fucking", "shit", "bitch", "asshole", "cunt", "dick", "pussy", "nigger", "faggot",
  "anjing", "anjeng", "bangsat", "bajingan", "kontol", "memek", "ngentot", "entot", "jancok", "jancuk",
  "goblok", "tolol", "babi", "brengsek", "kampret", "tai", "pepek", "lonte", "perek",
];

let schemaReady = false;
async function ensureSchema(db) {
  if (schemaReady) return;
  await db.batch([
    db.prepare(
      `CREATE TABLE IF NOT EXISTS notes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        text TEXT NOT NULL,
        author TEXT NOT NULL,
        color TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        ip_hash TEXT,
        on_board INTEGER NOT NULL DEFAULT 1,
        emailed_at INTEGER
      )`
    ),
    db.prepare("CREATE INDEX IF NOT EXISTS notes_board ON notes (on_board, id)"),
    db.prepare("CREATE INDEX IF NOT EXISTS notes_ip ON notes (ip_hash, created_at)"),
  ]);
  schemaReady = true;
}

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const clean = (v, max) =>
  String(v ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

function isBlocked(text) {
  const words = text.toLowerCase().normalize("NFKD").replace(/[^a-z0-9\s]/g, " ").split(/\s+/);
  return words.some((w) => BLOCKED.includes(w));
}

const hasLink = (text) => /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|id|io|xyz|co|me|ly)\b)/i.test(text);

async function sha256(str) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function verifyTurnstile(env, token, ip) {
  if (!env.TURNSTILE_SECRET) return true; // Turnstile is optional until a secret is set.
  if (!token) return false;
  const body = new FormData();
  body.append("secret", env.TURNSTILE_SECRET);
  body.append("response", token);
  if (ip) body.append("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  const out = await res.json().catch(() => ({}));
  return out.success === true;
}

async function listBoard(db) {
  const { results } = await db
    .prepare("SELECT id, text, author, color, created_at FROM notes WHERE on_board = 1 ORDER BY id DESC LIMIT ?")
    .bind(BOARD_SIZE)
    .all();
  return results;
}

async function handleNotes(request, env) {
  await ensureSchema(env.DB);

  if (request.method === "GET") {
    return json({ notes: await listBoard(env.DB) });
  }

  if (request.method !== "POST") return json({ error: "method" }, 405);

  const body = await request.json().catch(() => null);
  if (!body) return json({ error: "bad_request" }, 400);

  const text = clean(body.text, MAX_TEXT);
  const author = clean(body.from, MAX_FROM) || "a coworker";
  if (!text) return json({ error: "empty" }, 400);
  if (isBlocked(text) || isBlocked(author) || hasLink(text) || hasLink(author)) {
    return json({ error: "rejected" }, 422);
  }

  const ip = request.headers.get("CF-Connecting-IP") || "";
  if (!(await verifyTurnstile(env, body.token, ip))) return json({ error: "captcha" }, 403);

  const ipHash = ip ? await sha256(ip + (env.IP_SALT || "yaya-desk")) : null;
  const now = Date.now();
  if (ipHash) {
    const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM notes WHERE ip_hash = ? AND created_at > ?")
      .bind(ipHash, now - RATE_WINDOW_MS)
      .first();
    if (row && row.n >= RATE_MAX) return json({ error: "too_fast" }, 429);
  }

  const color = COLORS[Math.floor(Math.random() * COLORS.length)];
  await env.DB.batch([
    env.DB.prepare("INSERT INTO notes (text, author, color, created_at, ip_hash) VALUES (?, ?, ?, ?, ?)").bind(
      text,
      author,
      color,
      now,
      ipHash
    ),
    // Anything beyond the 20 newest leaves the board and waits for the digest.
    env.DB.prepare(
      "UPDATE notes SET on_board = 0 WHERE on_board = 1 AND id NOT IN (SELECT id FROM notes WHERE on_board = 1 ORDER BY id DESC LIMIT ?)"
    ).bind(BOARD_SIZE),
  ]);

  return json({ ok: true, notes: await listBoard(env.DB) }, 201);
}

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

async function sendDigest(env) {
  if (!env.RESEND_API_KEY || !env.NOTES_TO) return;
  await ensureSchema(env.DB);
  const { results } = await env.DB.prepare(
    "SELECT id, text, author, created_at FROM notes WHERE on_board = 0 AND emailed_at IS NULL ORDER BY id LIMIT 500"
  ).all();
  if (!results.length) return;

  const fmt = (ms) => new Date(ms).toLocaleString("id-ID", { timeZone: "Asia/Jakarta", dateStyle: "medium", timeStyle: "short" });
  const rows = results
    .map(
      (n) =>
        `<li style="margin:0 0 12px"><div style="font-size:16px">${esc(n.text)}</div><div style="color:#777;font-size:13px">dari ${esc(n.author)} · ${fmt(n.created_at)}</div></li>`
    )
    .join("");
  const textBody = results.map((n) => `- ${n.text} (dari ${n.author}, ${fmt(n.created_at)})`).join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Yaya's desk <onboarding@resend.dev>",
      to: [env.NOTES_TO],
      subject: `${results.length} sticky note dari meja kerjamu minggu ini`,
      html: `<p>Notes yang sudah turun dari papan minggu ini:</p><ul style="padding-left:18px">${rows}</ul>`,
      text: `Notes yang sudah turun dari papan minggu ini:\n\n${textBody}`,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);

  const ids = results.map((n) => n.id);
  await env.DB.prepare(`UPDATE notes SET emailed_at = ? WHERE id IN (${ids.map(() => "?").join(",")})`)
    .bind(Date.now(), ...ids)
    .run();
}

const YT_ID = /^[A-Za-z0-9_-]{11}$/;
async function handleTracks(request, ctx) {
  const url = new URL(request.url);
  const ids = [...new Set((url.searchParams.get("ids") || "").split(","))].filter((id) => YT_ID.test(id)).slice(0, 50);
  if (!ids.length) return json({ tracks: {} });
  const cache = caches.default;
  const key = new Request(`${url.origin}/api/tracks?ids=${ids.join(",")}`);
  const hit = await cache.match(key);
  if (hit) return hit;
  const entries = await Promise.all(
    ids.map(async (id) => {
      try {
        const res = await fetch(
          `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}`,
          { cf: { cacheTtl: 86400, cacheEverything: true } }
        );
        if (!res.ok) return [id, null];
        const o = await res.json();
        return [id, { title: clean(o.title, 140), author: clean(o.author_name, 80).replace(/ - Topic$/, "") }];
      } catch {
        return [id, null];
      }
    })
  );
  const out = new Response(JSON.stringify({ tracks: Object.fromEntries(entries) }), {
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=86400" },
  });
  ctx.waitUntil(cache.put(key, out.clone()));
  return out;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/api/tracks" || url.pathname === "/api/tracks/") {
      try {
        return await handleTracks(request, ctx);
      } catch (err) {
        console.error(err);
        return json({ tracks: {} }, 500);
      }
    }
    if (url.pathname === "/api/notes" || url.pathname === "/api/notes/") {
      try {
        return await handleNotes(request, env);
      } catch (err) {
        console.error(err);
        return json({ error: "server" }, 500);
      }
    }
    return env.ASSETS.fetch(request);
  },

  async scheduled(_event, env, ctx) {
    ctx.waitUntil(sendDigest(env));
  },
};
