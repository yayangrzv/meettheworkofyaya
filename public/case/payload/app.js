/* Payload Monitoring System: working prototype
   Visuals follow the Figma file "CK - MHU"; behaviour simulates the in-cab device. */
(function () {
'use strict';
const ICONS = window.PMS_ICONS;
const root = document.getElementById('pms');
const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- helpers ---------- */
function ic(n, s, c) {
  const d = ICONS[n]; if (!d) return '';
  s = s || 24;
  return `<svg class="ic" viewBox="${d[0]}" width="${s}" height="${s}"${c ? ` style="color:${c}"` : ''} aria-hidden="true">${d[1]}</svg>`;
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const MONTHS = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const fDate = d => `${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
const fTime = d => { let h = d.getHours(); const ap = h < 12 ? 'AM' : 'PM'; h = h % 12 || 12; return `${pad(h)}:${pad(d.getMinutes())} ${ap}`; };
const fDur = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`; };
const fStamp = d => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
const fThousand = n => Number(n).toLocaleString('id-ID');
const fDec = n => n.toFixed(1).replace('.', ',');
const wait = ms => new Promise(r => setTimeout(r, reduce ? Math.min(ms, 300) : ms));

/* ---------- state ---------- */
const OPERATORS = { '98989898': 'Aan Setiawan' };
const SAMPLE_KEY = '3f9c2e7a1b8d4c6e0a5f9b2d7c';
const REASONS = [
  ['Makan & Istirahat', 'linear-gradient(180deg,#ffd12b,#ff8c00)'], ['Isi BBM', 'linear-gradient(180deg,#005ddc,#00439e)'],
  ['Ibadah', '#ffd12a'], ['Toilet', '#9848ff'], ['Urusan Pribadi', 'linear-gradient(180deg,#18e438,#00ac1c)'], ['Pergantian Sesi', '#ffffff']];
function freshState() {
  return {
    screen: 'splash', theme: 'dark', themePref: 'Gelap',
    connected: false, sdOk: false, apiKey: '', imei: '861234567890123', url: 'server.example.com:5055',
    idIn: '', operator: null, opId: '',
    status: 'Load', sensorTon: 30, jtTon: 0, cycles: 1, durStart: Date.now() - (1 * 3600 + 32 * 60 + 22) * 1000, dist: 1512, blink: false,
    source: 'Sensor RS485', threshold: 4000, calibTon: 2000, calibLast: '11/09/2024 13:39:48', step: 0,
    numIn: '0', pauseSel: -1, pauseIdx: 0, pauseStart: 0,
    set: { shift: '06.00', service: true, loc: 'Medium', freq: 300, distance: 100, angle: 5, volt: 26, offline: false },
    reports: ['09/09/2024', '08/09/2024', '07/09/2024', '06/09/2024', '05/09/2024', '04/09/2024', '03/09/2024'],
    folder: null, edit: null
  };
}
let st = freshState();
let returnTimer = 0;

/* ---------- header ---------- */
function statusBar() {
  return `<div class="stat">
    <span>${ic('signal', 32)}GSM</span>
    <span>${ic('gps', 32)}GPS</span>
    <span>${st.connected ? ic('cloud', 32, '#18c93a') : ic('cloudOff', 32, 'var(--text2)')}Server</span>
    <span>${st.sdOk ? ic('sd', 32, '#18c93a') : ic('sdAlert', 32, 'var(--text2)')}SD Card</span></div>`;
}
function dateTime() {
  const d = new Date();
  return `<div class="dt"><span>${ic('date', 32)}<b data-clk="d" style="font-weight:500">${fDate(d)}</b></span><span>${ic('clock', 32)}<b data-clk="t" style="font-weight:500" class="num">${fTime(d)}</b></span></div>`;
}
const logo = `<div class="logo">${ic('logo', 60)}</div>`;
function hd(kind, back) {
  if (kind === 'main') {
    return `<header class="hd m">${logo}
      <div class="mcol">${statusBar()}${dateTime()}</div><div class="grow"></div>
      <div class="user"><div class="avatar">${ic('account', 48)}</div><div><b>${esc(st.operator || '')}</b><small class="num">${esc(st.opId)}</small></div></div>
      <button class="btn t" data-a="logout" style="margin-left:24px">${ic('logout', 48, '#e92525')}Keluar</button></header>`;
  }
  const lead = kind === 'detail' ? `<button class="iconbtn" data-a="${back}" aria-label="Kembali">${ic('back', 48)}</button>` : logo;
  const extra = kind === 'standby' ? `<div class="rt" style="margin-left:24px">
      <button class="iconbtn" data-a="openReports" aria-label="Laporan lokal">${st.sdOk ? ic('folder', 36) : ic('folderAlert', 36, '#e92525')}</button>
      <button class="iconbtn" data-a="openSettings" aria-label="Pengaturan">${ic('settings', 36)}</button></div>` : '';
  return `<header class="hd">${lead}${statusBar()}<div class="grow"></div>${dateTime()}${extra}</header>`;
}

/* ---------- shared pieces ---------- */
function btn(k, label, icon, a, extra) { return `<button class="btn ${k}" data-a="${a}" ${extra || ''}>${icon ? ic(icon, 48) : ''}${label}</button>`; }
function keypad() {
  const k = n => `<button class="key" data-k="${n}">${n}</button>`;
  return `<div class="kp">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k).join('')}
    <button class="key del" data-k="del" aria-label="Hapus">${ic('backspace', 63)}</button>${k(0)}
    <button class="key ok" data-k="ok" aria-label="Kirim">${ic('check', 63)}</button></div>`;
}
function swipe(label, a) {
  return `<div class="sw" data-sw="${a}"><div class="fill"></div><div class="lb">${label}</div>
    <div class="chev">${ic('chev2', 32)}</div><div class="knob">${ic('east', 40)}</div></div>`;
}
function spinner() {
  let s = '<div class="spin">';
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2, r = 44, sz = 10 + i * 2.6;
    s += `<i style="width:${sz}px;height:${sz}px;margin:${-sz / 2}px 0 0 ${-sz / 2}px;transform:translate(${(Math.cos(a) * r).toFixed(1)}px,${(Math.sin(a) * r).toFixed(1)}px);opacity:${(0.35 + i * 0.09).toFixed(2)}"></i>`;
  }
  return s + '</div>';
}

/* ---------- modal & toast ---------- */
function modal(o) {
  closeModal(true);
  let icon = '';
  if (o.icon === 'spin') icon = `<div class="mico">${spinner()}</div>`;
  else if (o.icon === 'ok') icon = `<div class="mico okc">${ic('checkCircle', 160)}</div>`;
  else if (o.icon === 'err') icon = `<div class="mico"><div class="disc">${ic('close', 72)}</div></div>`;
  else if (o.icon) icon = `<div class="mico">${o.disc === false ? `<div class="redic">${ic(o.icon, 140)}</div>` : `<div class="disc">${ic(o.icon, 72)}</div>`}</div>`;
  const btns = (o.buttons || []).map(b => btn(b[0], b[1], b[2], b[3])).join('');
  const el = document.createElement('div');
  el.className = 'ov';
  el.innerHTML = `<div class="mdl" role="dialog" aria-modal="true" aria-label="${esc(o.title)}">${icon}<div class="tx"><div class="h32">${esc(o.title)}</div>${(o.text || []).map(t => `<p>${esc(t)}</p>`).join('')}</div>
    ${o.buttons && o.buttons.length > 1 ? `<div class="row">${btns}</div>` : btns}</div>`;
  root.appendChild(el);
  const f = el.querySelector('button'); if (f) setTimeout(() => f.focus({ preventScroll: true }), 50);
}
function closeModal(now) {
  root.querySelectorAll('.ov').forEach(o => { if (now) o.remove(); else { o.classList.add('out'); setTimeout(() => o.remove(), 160); } });
}
function toast(msg) {
  root.querySelectorAll('.toast').forEach(t => t.remove());
  const t = document.createElement('div');
  t.className = 'toast'; t.setAttribute('role', 'status');
  t.innerHTML = `${ic('check', 32, '#00ac1c')}<span>${esc(msg)}</span><button class="x" data-a="closeToast" aria-label="Tutup">${ic('close', 28)}</button>`;
  root.appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 220); }, 2600);
}

/* ---------- screens ---------- */
const S = {};
S.splash = () => `<div class="scr splash"><div class="orb" style="left:164px;top:-376px"></div><div class="orb" style="left:946px;top:430px"></div>
  <div class="lg">${ic('logo', 240)}</div><h1>Payload Monitoring System</h1>
  <div class="from"><b>From</b><img src="/case/payload/lacak-${st.theme === 'light' ? 'l' : 'd'}.png" width="261" height="60" alt="Lacak.io"></div></div>`;

function field(o) {
  const v = o.value ? `<span class="v num">${esc(o.value)}${o.focus ? '<i class="caret"></i>' : ''}</span>` : `<span class="v">${o.focus ? '<i class="caret" style="margin:0 4px 0 0"></i>' : ''}<span class="ph">${esc(o.ph || '')}</span></span>`;
  return `<div class="fld"><div class="cap">${ic(o.icon, 28)}${o.label}</div>
    <div class="inp${o.dis ? ' dis' : ''}${o.focus ? ' focus' : ''}" ${o.a ? `data-a="${o.a}" role="button" tabindex="0"` : ''} data-in="${o.key || ''}">${v}
    ${o.right ? `<button class="ir" data-a="${o.right}" aria-label="Tempel">${ic('paste', 36)}</button>` : ''}</div></div>`;
}
S.connect = () => `${hd('start')}<div class="body"><div class="card" style="position:absolute;left:240px;top:38px;width:800px;padding:40px;display:flex;flex-direction:column;gap:24px;box-shadow:4px 4px 8px rgba(0,0,0,.08)">
  <div class="h32" style="text-align:center">Hubungkan ke Server</div>
  ${field({ icon: 'tablet', label: 'IMEI', value: st.imei, dis: true })}
  ${field({ icon: 'key', label: 'API Key', value: st.apiKey, ph: 'Masukkan API Key', focus: kb.for === 'apiKey', a: 'focusApi', right: 'pasteKey', key: 'apiKey' })}
  ${field({ icon: 'tv', label: 'URL Server', value: st.url, right: 'pasteUrl' })}
  ${btn('p', 'Hubungkan', 'compare', 'connect')}</div></div>`;

S.login = () => `${hd('standby')}<div class="body">
  <div class="card" style="position:absolute;left:40px;top:24px;width:580px;height:672px;padding:40px;display:flex;flex-direction:column;justify-content:center;gap:24px;box-shadow:4px 4px 8px rgba(0,0,0,.08)">
    <div class="h32" style="text-align:center">Login Operator</div>
    ${field({ icon: 'account', label: 'ID Operator', value: st.idIn, ph: 'Masukkan ID Operator', focus: true, key: 'idIn' })}
    <button class="btn t s" data-a="sync" style="align-self:center">${ic('sync', 36, '#18c93a')}Segarkan Sinkronisasi</button></div>
  <div style="position:absolute;left:660px;top:24px">${keypad()}</div></div>`;

function mainCell(icon, label, value, unit, extra) {
  return `<div class="cell" style="width:242px;height:215px;padding:16px 24px;display:flex;flex-direction:column;gap:16px">
    <div style="height:117px;display:flex;gap:8px;align-items:center">${ic(icon, 24, 'var(--text2)')}<span class="lbl">${label}</span></div>
    <div class="big num" ${extra || ''}>${value}${unit ? `<span class="unit">${unit}</span>` : ''}</div></div>`;
}
S.main = () => `${hd('main')}<div class="body m" style="padding:24px;display:flex;gap:24px">
  <div style="width:968px;display:flex;flex-direction:column;gap:24px">
    <div style="display:flex;flex-direction:column;gap:24px"><div class="lbl">Informasi Unit</div>
      <div class="card" style="display:flex">
        <div class="cell" style="width:484px;padding:16px 24px;display:flex;flex-direction:column;gap:24px"><div style="display:flex;gap:16px;align-items:center">${ic('plate', 24, 'var(--text2)')}<span class="lbl">No. Lambung</span></div><div class="big">XCT2818</div></div>
        <div class="cell" style="width:484px;padding:16px 24px;display:flex;flex-direction:column;gap:24px"><div style="display:flex;gap:16px;align-items:center">${ic('switch', 24, 'var(--text2)')}<span class="lbl">Status Mesin</span></div><div class="big" style="display:flex;gap:16px;align-items:center"><span class="ind"></span>Mesin Menyala</div></div>
      </div></div>
    <div style="display:flex;flex-direction:column;gap:24px"><div class="lbl">Informasi Produksi</div>
      <div class="card"><div style="display:flex">
        ${mainCell('excavator', 'Status', `<span data-v="status">${st.status}</span>`)}
        ${mainCell('weightS', 'Beban Muatan Sensor', `<span data-v="sensor">${st.status === 'Load' ? st.sensorTon : 0}</span>`, 'TON')}
        ${mainCell('bridge', 'Beban Muatan Jembatan Timbang', `<span data-v="jt">${fThousand(st.jtTon)}</span>`, 'TON')}
        ${mainCell('cycle', 'Jumlah Cycle', `<span data-v="cycles">${st.cycles}</span>`)}</div>
        <div class="cell" style="padding:16px 24px;display:flex;flex-direction:column;gap:16px;height:156px">
          <div style="display:flex;gap:8px;align-items:center">${ic('sticky', 24, 'var(--text2)')}<span class="lbl">Ringkasan Akumulasi Sejak Reset</span></div>
          <div style="display:flex;gap:36px"><div style="width:424px;display:flex;flex-direction:column;gap:8px"><span class="lbl">Durasi</span><span class="big num" data-dur>${fDur(Date.now() - st.durStart)}</span></div>
            <div style="width:1px;background:var(--border)"></div>
            <div style="width:424px;display:flex;flex-direction:column;gap:8px"><span class="lbl">Jarak</span><span class="big num"><span data-v="dist">${fThousand(Math.floor(st.dist)).replace('.', ',')}</span><span class="unit">KM</span></span></div></div></div>
      </div></div></div>
  <div style="width:240px;display:flex;flex-direction:column;gap:24px">
    <button class="act" data-a="askReset" style="height:104px;background:var(--g-dark)">${ic('restart', 48, '#f05a22')}Reset<br>Counter</button>
    <button class="act" data-a="openCalib" style="height:104px;background:var(--g-green);color:#0d1116;justify-content:center">${ic('insights', 48, '#0d1116')}Kalibrasi</button>
    <button class="act" data-a="openPause" style="height:104px;background:var(--g-yellow);color:#0d1116;justify-content:center">${ic('pause', 48, '#0d1116')}Tunda<br>Kerja</button>
    <button class="act jt${st.blink ? ' blink' : ''}" data-a="openJt" style="height:240px;background:var(--g-red)">${ic('weight', 80, '#fff')}Muatan<br>Jembatan<br>Timbang</button>
  </div></div>`;

/* calibration */
const STEPS = [
  ['Memulai Kalibrasi', 'Saat kalibrasi sensor dimulai, pastikan alat dalam keadaan diam hingga proses selesai.', 'MULAI KALIBRASI'],
  ['Menuju Permukaan Rata', 'Silakan menuju ke jalan yang permukaannya rata dan pastikan muatan kosong.', 'SUDAH DI PERMUKAAN RATA'],
  ['Menuju Lokasi Loading', 'Pastikan truk berada dalam posisi yang benar sebelum memulai proses pengisian muatan.', 'SELESAI LOADING'],
  ['Menuju Lokasi Dumping', 'Silakan menuju lokasi dumping dan pastikan area pembuangan aman.', 'SELESAI DUMPING']];
let sensorBase = 6.1;
function sensorCell(n, label) {
  return `<div class="cell" style="width:199px;height:164px;padding:24px;display:flex;flex-direction:column;gap:24px">
    <div style="display:flex;gap:8px;align-items:center"><span style="width:28px;height:28px;border-radius:50%;background:var(--g-primary);color:#fff;font-size:16px;font-weight:500;display:grid;place-items:center">${n}</span><span class="lbl" style="white-space:nowrap">${label}</span></div>
    <div class="big num" data-sn="${n}">${fDec(sensorBase)}</div></div>`;
}
function detailRow(icon, label, value, unit, extra) {
  return `<div style="display:flex;align-items:center;gap:40px;min-height:28px"><div style="width:276px;display:flex;gap:16px;align-items:center">${ic(icon, 28, 'var(--text2)')}<span style="font-size:18px;color:var(--text2)">${label}</span></div>
    <div style="display:flex;gap:24px;align-items:center;font-size:18px;font-weight:600" class="num">${value}${unit ? `<span style="font-weight:400;color:var(--text2)">${unit}</span>` : ''}${extra || ''}</div></div>`;
}
S.calib = () => {
  const s = STEPS[st.step];
  const line = '<div style="height:1px;background:var(--border)"></div>';
  return `${hd('detail', 'calibBack')}<div class="body" style="padding:24px;display:flex;flex-direction:column;gap:16px">
  <div style="display:flex;align-items:center;height:52px"><div class="h32" style="flex:1">Kalibrasi Berjalan</div>
    <button class="sel" data-a="askSource">${ic(st.source === 'Sensor RS485' ? 'plug' : 'database', 28)}<span class="v">${st.source}</span>${ic('dropdown', 24)}</button></div>
  <div style="display:flex;gap:24px">
    <div style="width:604px;display:flex;flex-direction:column;gap:16px"><div class="lbl">Kalibrasi Muatan</div>
      <div class="card" style="display:flex;height:328px"><div>${sensorCell(1, 'Front Right')}${sensorCell(3, 'Rear Right')}</div><div>${sensorCell(2, 'Front Left')}${sensorCell(4, 'Rear Left')}</div>
        <div class="cell" style="width:206px;padding:24px;display:flex;flex-direction:column;justify-content:center;gap:16px"><div style="display:flex;gap:8px;align-items:center">${ic('paste', 24, 'var(--text2)')}<span class="lbl">Cummulative</span></div><div class="big num" data-sn="c">${fDec(sensorBase)}</div></div></div></div>
    <div style="width:604px;display:flex;flex-direction:column;gap:16px"><div class="lbl">Detail Kalibrasi</div>
      <div class="card" style="height:328px;padding:16px 24px;display:flex;flex-direction:column;gap:7px;justify-content:space-between">
        ${detailRow('update', 'Terakhir di Kalibrasi', `<span data-v="calibLast">${st.calibLast}</span>`)}${line}
        ${detailRow('calibration', 'Muatan Kalibrasi', `<span data-v="calibTon">${fThousand(st.calibTon)}</span>`, 'TON')}${line}
        ${detailRow('slope', 'Slope', '44.000')}${line}${detailRow('intercept', 'Intercept', '44.000')}${line}
        ${detailRow('circle', 'Avg. Sensor Value Empty', '44.000')}${line}${detailRow('circle', 'Avg. Sensor Value Loaded', '44.000')}${line}
        ${detailRow('sensors', 'Sensor Value Treshold', fThousand(st.threshold), '', `<button class="btn t" data-a="editThreshold" style="height:40px;padding:6px 12px;gap:8px;font-size:18px;font-weight:400;margin-left:14px">${ic('edit', 28)}Edit Value</button>`)}
      </div></div></div>
  <div style="display:flex;flex-direction:column;gap:16px"><div class="lbl">Status Aktivitas</div>
    <div class="card" style="padding:24px;display:flex;gap:24px;align-items:center;height:178px">
      <div style="flex:1;display:flex;flex-direction:column;gap:8px" class="stepTx">
        <div style="display:flex;gap:16px;align-items:center"><span style="width:60px;height:60px;margin:6px;border-radius:50%;background:var(--g-primary);color:#fff;font-size:24px;font-weight:500;display:grid;place-items:center">${st.step + 1}</span><span class="h32">${s[0]}</span></div>
        <div class="lbl" style="line-height:25px">${s[1]}</div></div>
      ${st.step > 0 ? `<button data-a="askExitCalib" aria-label="Hentikan kalibrasi" style="width:96px;height:96px;border-radius:50%;background:var(--g-red);display:grid;place-items:center;color:#fff;flex:none">${ic('close', 48)}</button>` : ''}
      ${swipe(s[2], 'calibNext')}</div></div></div>`;
};
function numScreen(title, sub, back) {
  return `${hd('detail', back)}<div class="body">
  <div class="card" style="position:absolute;left:40px;top:24px;width:580px;height:672px;padding:40px;display:flex;flex-direction:column;justify-content:center;gap:24px">
    <div class="h32" style="text-align:center">${title}</div>${sub ? `<div style="text-align:center;font-size:24px;font-weight:500;color:var(--text2);margin-top:-8px">${sub}</div>` : ''}
    <div class="inp focus" data-in="numIn"><span class="v num">${esc(st.numIn)}<i class="caret"></i></span></div></div>
  <div style="position:absolute;left:660px;top:24px">${keypad()}</div></div>`;
}
S.calibInput = () => numScreen('Masukkan Jumlah Muatan', '(TONASE)', 'calibInputBack');
S.threshold = () => numScreen('Masukkan Treshold Sensor', '', 'thresholdBack');
S.jt = () => numScreen('Masukkan Jumlah Muatan<br>Jembatan Timbang', '(TONASE)', 'goMain');

/* work pause */
S.pause = () => `${hd('detail', 'goMain')}<div class="body" style="padding:24px 40px">
  <div class="h32">Tunda Kerja</div>
  <div class="card scroll" style="margin-top:24px;height:496px">
    ${REASONS.map((r, i) => `<button class="opt${st.pauseSel === i ? ' on' : ''}" data-a="pickPause" data-i="${i}" style="height:88px;gap:40px"><span style="width:40px;height:40px;border-radius:6px;background:${r[1]};flex:none"></span>${r[0]}<span class="ck">${ic('check', 40)}</span></button>`).join('')}</div>
  <div style="display:flex;gap:24px;margin-top:24px">${btn('r', 'Batalkan', 'close', 'goMain', 'style="flex:1"')}${btn('g', 'Mulai Tunda Kerja', 'check', 'startPause', `style="flex:1" ${st.pauseSel < 0 ? 'disabled' : ''}`)}</div></div>`;
S.pauseOn = () => {
  const r = REASONS[st.pauseIdx];
  return `${hd('detail', 'noop')}<div class="body" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:48px">
  <div style="display:flex;flex-direction:column;align-items:center;gap:32px">
    <div style="font-size:24px;color:var(--text2)">Mode Tunda Kerja</div>
    <div style="display:flex;align-items:center;gap:80px">
      <div style="display:flex;align-items:center;gap:24px"><span style="width:64px;height:64px;border-radius:10px;background:${r[1]}"></span><span style="font-size:48px;font-weight:700">${r[0]}</span></div>
      <div style="display:flex;flex-direction:column;align-items:center;gap:12px"><span style="font-size:20px;color:var(--text2)">Durasi Berjalan</span><span class="num" data-pause style="font-size:48px;font-weight:700;color:#f0402a;letter-spacing:.16px">00:00:00</span></div></div></div>
  ${swipe('KEMBALI BEKERJA', 'endPause')}
  <button class="btn t s" data-a="sync">${ic('sync', 36, '#18c93a')}Segarkan Sinkronisasi</button></div>`;
};

/* settings */
function srow(label, value, a, chev) {
  return `<button class="srow" ${a ? `data-a="${a}"` : 'tabindex="-1" style="cursor:default"'}><span>${label}</span><span class="v num">${value}</span>${chev ? ic('chevron', 28, 'var(--text)') : ''}</button>`;
}
function tog(label, key) {
  return `<button class="srow" data-a="toggle" data-k="${key}" role="switch" aria-checked="${st.set[key]}"><span>${label}</span><span class="tog${st.set[key] ? ' on' : ''}"></span></button>`;
}
S.settings = () => `${hd('detail', 'goLogin')}<div class="body scroll" data-keep-scroll="settings" style="padding:0 24px 24px">
  <div class="sec">General</div>
  ${srow('Shift', st.set.shift, 'edit:shift', true)}${srow('Tema', st.themePref, 'edit:theme', true)}${srow('Informasi Versi', 'V.01.00')}
  <div class="sec" style="padding-top:40px">Traccar Client</div>
  ${tog('Service Status', 'service')}${srow('IMEI', st.imei)}${srow('Server URL', esc(st.url), 'edit:url')}${srow('API Key', esc(st.apiKey || '-'), 'edit:apiKey')}
  ${srow('Location Accuracy', st.set.loc, 'edit:loc', true)}${srow('Frequency', st.set.freq, 'edit:freq')}${srow('Distance', st.set.distance, 'edit:distance')}
  ${srow('Angle', st.set.angle, 'edit:angle')}${srow('Board voltage ignition (v)', st.set.volt, 'edit:volt')}${tog('Offline Buffering', 'offline')}</div>`;
const EDITS = {
  shift: { t: 'list', title: 'Shift', opts: ['06.00', '18.00'], get: () => st.set.shift, put: v => st.set.shift = v },
  theme: { t: 'list', title: 'Tema', opts: ['Gelap', 'Terang', 'Sesuai dengan sistem'], get: () => st.themePref, put: v => { st.themePref = v; applyTheme(v === 'Terang' ? 'light' : v === 'Gelap' ? 'dark' : sysTheme()); } },
  loc: { t: 'list', title: 'Location Accuracy', opts: ['High', 'Medium', 'Low'], get: () => st.set.loc, put: v => st.set.loc = v },
  url: { t: 'text', title: 'Server URL', get: () => st.url, put: v => st.url = v },
  apiKey: { t: 'text', title: 'API Key', get: () => st.apiKey, put: v => st.apiKey = v },
  freq: { t: 'num', title: 'Frequency', get: () => st.set.freq, put: v => st.set.freq = v },
  distance: { t: 'num', title: 'Distance', get: () => st.set.distance, put: v => st.set.distance = v },
  angle: { t: 'num', title: 'Angle', get: () => st.set.angle, put: v => st.set.angle = v },
  volt: { t: 'num', title: 'Board voltage ignition (v)', get: () => st.set.volt, put: v => st.set.volt = v }
};
S.editNum = () => numScreen(EDITS[st.edit.key].title, '', 'goSettings');
S.editText = () => `${hd('detail', 'goSettings')}<div class="body">
  <div class="card" style="position:absolute;left:40px;top:40px;width:1200px;padding:40px;display:flex;flex-direction:column;gap:24px">
    <div class="h32" style="text-align:center">${EDITS[st.edit.key].title}</div>
    <div class="inp${kb.for === 'edit' ? ' focus' : ''}" data-a="focusEdit" role="button" tabindex="0" data-in="edit"><span class="v">${esc(st.edit.val)}${kb.for === 'edit' ? '<i class="caret"></i>' : ''}</span>${ic('paste', 36, 'var(--active)')}</div>
    <div style="display:flex;gap:24px">${btn('r', 'Batalkan', 'close', 'goSettings', 'style="flex:1"')}${btn('g', 'Simpan', 'check', 'saveEdit', 'style="flex:1"')}</div></div></div>`;
S.editList = () => {
  const e = EDITS[st.edit.key];
  return `${hd('detail', 'goSettings')}<div class="body">
  <div class="card" style="position:absolute;left:40px;top:40px;width:1200px;padding:32px 40px 40px;display:flex;flex-direction:column;gap:24px">
    <div class="h32" style="text-align:center">${e.title}</div>
    <div>${e.opts.map(o => `<button class="opt${st.edit.val === o ? ' on' : ''}" data-a="pickOpt" data-v="${esc(o)}">${esc(o)}<span class="ck">${ic('check', 40)}</span></button>`).join('')}</div>
    <div style="display:flex;gap:24px">${btn('r', 'Batalkan', 'close', 'goSettings', 'style="flex:1"')}${btn('g', 'Simpan', 'check', 'saveEdit', `style="flex:1" ${st.edit.val === e.get() ? 'disabled' : ''}`)}</div></div></div>`;
};

/* reports */
function table(rows, empty) {
  return `<div class="tbl"><div class="th"><span>Name</span><span>Size</span><span>Date Added</span></div>
  ${rows.length ? rows.join('') : `<div class="empty">${empty}</div>`}</div>`;
}
S.reports = () => `${hd('detail', 'goLogin')}<div class="body">
  <div style="display:flex;align-items:center;padding:24px 40px 26px 40px"><div class="h32" style="flex:1">Local/Payload Summary Report</div>
    ${st.reports.length ? `<button class="btn t s" data-a="askDelAll" style="height:52px;gap:16px">${ic('deleteForever', 32, '#e92525')}Hapus Semua</button>` : ''}</div>
  <div class="scroll" style="height:600px">${table(st.reports.map((r, i) => `<button class="tr" data-a="openFolder" data-i="${i}"><span>${ic('folder', 28, '#ffb300')}${r}</span><span>121 KB</span><span class="num">${r} 06:12</span></button>`), 'Belum ada laporan tersimpan di SD card.')}</div></div>`;
S.folder = () => `${hd('detail', 'goReports')}<div class="body">
  <div style="display:flex;align-items:center;padding:24px 40px 26px 40px;gap:16px">${ic('folder', 32, '#ffb300')}<div class="h32" style="flex:1">${st.folder}</div>
    <button class="btn t s" data-a="askDelOne" style="height:52px;gap:16px">${ic('delete', 32, '#e92525')}Hapus Folder Ini</button></div>
  ${table([`<div class="tr"><span>${ic('table', 28, '#18c93a')}${st.folder}.xlsx</span><span>121 KB</span><span class="num">${st.folder} 06:12</span></div>`])}</div>`;

/* ---------- on-screen keyboard ---------- */
const kb = { for: null, el: null, nums: false, shift: false };
function kbHtml() {
  const rows = kb.nums ? [['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'], ['-', '/', ':', ';', '(', ')', '@', '_', '.'], ['~', '#', '%', '*', '+', '=', '!', '?']]
    : [['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'], ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'], ['z', 'x', 'c', 'v', 'b', 'n', 'm']];
  const t = c => kb.shift && !kb.nums ? c.toUpperCase() : c;
  return `<div class="r">${rows[0].map(c => `<button data-kb="${t(c)}">${t(c)}</button>`).join('')}</div>
  <div class="r">${rows[1].map(c => `<button data-kb="${t(c)}">${t(c)}</button>`).join('')}</div>
  <div class="r"><button class="fn" data-kb="shift" aria-label="Shift">${kb.nums ? '' : '⇧'}</button>${rows[2].map(c => `<button data-kb="${t(c)}">${t(c)}</button>`).join('')}<button class="fn" data-kb="del" aria-label="Hapus">⌫</button></div>
  <div class="r"><button class="fn" data-kb="nums">${kb.nums ? 'ABC' : '?123'}</button><button class="sp" data-kb=" " aria-label="Spasi"></button><button data-kb=".">.</button><button class="go" data-kb="done" aria-label="Selesai">${ic('check', 36)}</button></div>`;
}
function openKb(target) {
  kb.for = target;
  if (!kb.el) { kb.el = document.createElement('div'); kb.el.className = 'kb'; root.appendChild(kb.el); }
  kb.el.innerHTML = kbHtml();
  requestAnimationFrame(() => kb.el.classList.add('show'));
}
function closeKb() {
  if (!kb.for) return;
  kb.for = null;
  if (kb.el) { kb.el.classList.remove('show'); }
  rerender();
}
function kbType(k) {
  if (k === 'shift') { kb.shift = !kb.shift; kb.el.innerHTML = kbHtml(); return; }
  if (k === 'nums') { kb.nums = !kb.nums; kb.el.innerHTML = kbHtml(); return; }
  if (k === 'done') { closeKb(); return; }
  let v = kb.for === 'edit' ? st.edit.val : st[kb.for];
  v = k === 'del' ? v.slice(0, -1) : (v + k).slice(0, 64);
  if (kb.for === 'edit') st.edit.val = v; else st[kb.for] = v;
  if (kb.shift && k.length === 1) { kb.shift = false; kb.el.innerHTML = kbHtml(); }
  const inp = root.querySelector(`[data-in="${kb.for}"] .v`);
  if (inp) inp.innerHTML = v ? `${esc(v)}<i class="caret"></i>` : '<i class="caret" style="margin:0 4px 0 0"></i>' + (kb.for === 'apiKey' ? '<span class="ph">Masukkan API Key</span>' : '');
}

/* ---------- navigation ---------- */
let cur = null;
function show(name, dir) {
  if (kb.el) { kb.el.classList.remove('show'); kb.for = null; }
  closeModal(true);
  const prev = cur && root.querySelector('.scr-host');
  const keep = prev && prev.querySelector('[data-keep-scroll]');
  if (keep) S._scroll = keep.scrollTop;
  st.screen = name; cur = name;
  const host = document.createElement('div');
  host.className = 'scr scr-host ' + (dir === 'b' ? 'in-b' : dir === 'u' ? 'in-u' : dir === 'none' ? '' : 'in-f');
  host.innerHTML = S[name]();
  if (prev) prev.replaceWith(host); else root.prepend(host);
  const k2 = host.querySelector('[data-keep-scroll]');
  if (k2 && name === 'settings' && dir === 'b' && S._scroll) k2.scrollTop = S._scroll;
  bindSwipes(host);
  document.dispatchEvent(new CustomEvent('pms:screen', { detail: name }));
  if (name === 'main') scheduleReturn(); else clearTimeout(returnTimer);
}
function rerender() {
  const host = root.querySelector('.scr-host'); if (!host) return;
  const sc = host.querySelector('.scroll'); const top = sc ? sc.scrollTop : 0;
  host.className = 'scr scr-host';
  host.innerHTML = S[cur]();
  const sc2 = host.querySelector('.scroll'); if (sc2) sc2.scrollTop = top;
  bindSwipes(host);
}
function sysTheme() { return document.documentElement.dataset.ui === 'light' ? 'light' : 'dark'; }
function applyTheme(t) {
  st.theme = t; root.dataset.theme = t;
  document.dispatchEvent(new CustomEvent('pms:theme', { detail: t }));
}
function scheduleReturn() {
  clearTimeout(returnTimer);
  if (st.status === 'Load' && !st.blink) returnTimer = setTimeout(() => {
    if (cur !== 'main') return;
    st.status = 'Return'; st.blink = true;
    const s = root.querySelector('[data-v="status"]'); if (s) { s.textContent = 'Return'; s.classList.add('flash'); }
    const sn = root.querySelector('[data-v="sensor"]'); if (sn) sn.textContent = '0';
    const b = root.querySelector('.act.jt'); if (b) b.classList.add('blink');
  }, 9000);
}

/* ---------- keypad handling ---------- */
function keypadPress(k) {
  const isLogin = cur === 'login';
  const key = isLogin ? 'idIn' : 'numIn';
  let v = st[key];
  if (k === 'ok') return keypadSubmit();
  if (k === 'del') v = v.slice(0, -1);
  else { if (!isLogin && v === '0') v = ''; v = (v + k).slice(0, isLogin ? 12 : 6); }
  if (!isLogin && v === '') v = '0';
  st[key] = v;
  const inp = root.querySelector(`[data-in="${key}"]`);
  if (inp) { inp.classList.remove('err'); inp.querySelector('.v').innerHTML = v ? `<span class="num">${esc(v)}</span><i class="caret"></i>` : (isLogin ? '<i class="caret" style="margin:0 4px 0 0"></i><span class="ph">Masukkan ID Operator</span>' : '<i class="caret" style="margin:0"></i>'); }
}
function shakeInput(key) {
  const inp = root.querySelector(`[data-in="${key}"]`); if (!inp) return;
  inp.classList.add('err');
  if (!reduce) inp.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-10px)' }, { transform: 'translateX(10px)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(0)' }], { duration: 320 });
}
async function keypadSubmit() {
  if (cur === 'login') {
    if (!st.idIn) return shakeInput('idIn');
    modal({ icon: 'spin', title: 'Login Operator', text: ['Sedang memproses login Anda. Proses ini mungkin memerlukan waktu sebentar.'] });
    await wait(1400);
    const name = OPERATORS[st.idIn];
    if (name) {
      st.operator = name; st.opId = st.idIn;
      modal({ icon: 'ok', title: `Selamat Datang, ${name}!`, text: [`ID Operator: ${st.idIn}`, 'Selamat bekerja dan perhatikan setiap SOP bekerja. Terima kasih!'], buttons: [['g', 'Ke Halaman Utama', 'check', 'goMainFresh']] });
    } else {
      modal({ icon: 'err', title: 'ID Operator Tidak Ditemukan', text: ['ID Operator tidak ditemukan, periksa kembali ID yang dimasukkan atau periksa koneksi.'], buttons: [['r', 'Coba Lagi', 'refresh', 'retryLogin']] });
    }
    return;
  }
  const n = parseInt(st.numIn, 10) || 0;
  if (cur === 'calibInput') {
    if (!n) return shakeInput('numIn');
    st.pendingCalib = n; st.step = 0; sensorBase = 6.1;
    show('calib', 'b');
    modal({ icon: 'spin', title: 'Sedang Menghitung Kalibrasi', text: ['Proses ini mungkin memerlukan beberapa saat dan mohon jangan menutup aplikasi.'] });
    await wait(2000);
    st.calibTon = st.pendingCalib; st.calibLast = fStamp(new Date());
    ['calibTon', 'calibLast'].forEach(k => { const e = root.querySelector(`[data-v="${k}"]`); if (e) { e.textContent = k === 'calibTon' ? fThousand(st.calibTon) : st.calibLast; e.classList.add('flash'); } });
    modal({ icon: 'ok', title: 'Kalibrasi Selesai', text: ['Kalibrasi sensor selesai. Silakan periksa kembali data payload untuk memastikan akurasi.'], buttons: [['g', 'Selesaikan', 'check', 'goMain']] });
  } else if (cur === 'threshold') {
    st.threshold = n; show('calib', 'b'); toast('Sensor Value Treshold berhasil diperbarui');
  } else if (cur === 'jt') {
    if (!n) return shakeInput('numIn');
    st.jtTon = n; st.blink = false; st.cycles += 1; st.status = 'Load';
    show('main', 'b');
    modal({ icon: 'ok', title: 'Muatan Jembatan Timbang Berhasil di Submit', text: ['Data muatan jembatan timbang telah tersimpan dan tercatat pada cycle ini.'], buttons: [['g', 'Selesaikan', 'check', 'closeModalFlash']] });
  } else if (cur === 'editNum') {
    st.edit.val = n; saveEdit();
  }
}

/* ---------- swipe to confirm ---------- */
function bindSwipes(scope) {
  scope.querySelectorAll('.sw').forEach(sw => {
    const knob = sw.querySelector('.knob'), fill = sw.querySelector('.fill'), lb = sw.querySelector('.lb');
    const max = 540 - 72 - 32;
    let x0 = 0, dx = 0, drag = false, scale = 1;
    const set = d => { knob.style.transform = `translateX(${d}px)`; fill.style.width = `${104 + d}px`; lb.style.opacity = String(1 - d / max * 0.9); };
    const finish = () => {
      sw.classList.add('done'); set(max);
      setTimeout(() => ACT[sw.dataset.sw] && ACT[sw.dataset.sw](), 220);
    };
    const down = e => { drag = true; sw.classList.remove('back'); x0 = e.clientX; scale = root.getBoundingClientRect().width / 1280 || 1; knob.setPointerCapture && knob.setPointerCapture(e.pointerId); };
    const move = e => { if (!drag) return; dx = Math.max(0, Math.min(max, (e.clientX - x0) / scale)); set(dx); };
    const up = () => { if (!drag) return; drag = false; if (dx > max * 0.82) finish(); else { sw.classList.add('back'); set(0); } dx = 0; };
    knob.addEventListener('pointerdown', down); knob.addEventListener('pointermove', move);
    knob.addEventListener('pointerup', up); knob.addEventListener('pointercancel', up);
    // tap or keyboard on the track: animate a full swipe so it is still usable without dragging
    sw.addEventListener('click', e => { if (e.target.closest('.knob') && Math.abs(dx) > 2) return; if (sw.dataset.hint) return; sw.dataset.hint = 1; sw.classList.add('back'); set(max * 0.35); setTimeout(() => { set(0); delete sw.dataset.hint; }, 380); });
    sw.tabIndex = 0; sw.setAttribute('role', 'button'); sw.setAttribute('aria-label', lb.textContent + ' (geser ke kanan, atau tekan Enter)');
    sw.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); finish(); } });
  });
}

/* ---------- actions ---------- */
async function saveEdit() {
  const e = EDITS[st.edit.key];
  e.put(st.edit.val);
  if (kb.el) kb.el.classList.remove('show'); kb.for = null;
  modal({ icon: 'spin', title: 'Memperbarui Pengaturan...', text: ['Halaman pengaturan sedang diperbarui. Harap tunggu beberapa saat.'] });
  await wait(1100);
  show('settings', 'b');
}
const ACT = {
  noop() {},
  closeToast() { root.querySelectorAll('.toast').forEach(t => t.remove()); },
  focusApi() { if (kb.for !== 'apiKey') { openKb('apiKey'); rerender(); } },
  pasteKey() { st.apiKey = SAMPLE_KEY; if (kb.el) kb.el.classList.remove('show'); kb.for = null; rerender(); toast('API Key berhasil di tempel'); },
  pasteUrl() { toast('URL Server berhasil di tempel'); },
  async connect() {
    closeKb();
    modal({ icon: 'spin', title: 'Sedang Menghubungkan ke Server', text: ['Proses ini mungkin memerlukan beberapa saat dan mohon jangan menutup aplikasi.'] });
    await wait(1600);
    if (st.apiKey.length >= 8) {
      st.connected = true;
      root.querySelectorAll('.stat').forEach(s => s.outerHTML = statusBar());
      modal({ icon: 'ok', title: 'Berhasil Terhubung ke Server', text: ['Sistem telah terhubung ke server. Harap login untuk melanjutkan ke sistem monitoring payload.'], buttons: [['g', 'Ke Halaman Login', 'check', 'goLogin']] });
    } else {
      modal({ icon: 'err', title: 'Gagal Terhubung ke Server', text: ['Sistem gagal terhubung ke server. Harap periksa kembali apabila terdapat kesalahan input nilai dan coba kembali.'], buttons: [['r', 'Coba Lagi', 'refresh', 'closeModal']] });
    }
  },
  closeModal() { closeModal(); },
  closeModalFlash() {
    closeModal();
    const j = root.querySelector('[data-v="jt"]'); if (j) countUp(j, st.jtTon);
    const c = root.querySelector('[data-v="cycles"]'); if (c) c.classList.add('flash');
  },
  goLogin() { st.idIn = ''; show('login', cur === 'connect' || cur === 'main' ? 'f' : 'b'); },
  retryLogin() { st.idIn = ''; closeModal(); const i = root.querySelector('[data-in="idIn"] .v'); if (i) i.innerHTML = '<i class="caret" style="margin:0 4px 0 0"></i><span class="ph">Masukkan ID Operator</span>'; },
  sync(el) { const s = el.querySelector('svg'); if (s && !reduce) s.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], { duration: 700, easing: 'ease-in-out' }); },
  goMainFresh() { show('main', 'f'); },
  goMain() { show('main', cur === 'connect' ? 'f' : 'b'); },
  logout() {
    modal({ icon: 'logout', title: 'Keluar dari Akun Operator?', text: ['Apakah Anda yakin ingin keluar sebagai operator? Semua data telah disinkronkan dengan sistem online. Anda dapat login kembali kapan saja.'], buttons: [['gr', 'Batalkan', 'close', 'closeModal'], ['r', 'Keluar', 'check', 'doLogout']] });
  },
  doLogout() { st.operator = null; st.idIn = ''; show('login', 'b'); },
  askReset() {
    modal({ icon: 'restart', title: 'Ulangi Perhitungan Proses?', text: ['Anda yakin untuk mengulangi perhitungan proses? Durasi, jarak, dan jumlah cycle sejak reset akan kembali ke nol.'], buttons: [['gr', 'Batalkan', 'close', 'closeModal'], ['r', 'Reset Counter', 'check', 'doReset']] });
  },
  doReset() {
    st.durStart = Date.now(); st.dist = 0; st.cycles = 0; st.jtTon = 0; closeModal();
    ['cycles', 'dist', 'jt'].forEach(k => { const e = root.querySelector(`[data-v="${k}"]`); if (e) { e.textContent = '0'; e.classList.remove('flash'); void e.offsetWidth; e.classList.add('flash'); } });
  },
  openCalib() { st.step = 0; sensorBase = 6.1; show('calib', 'f'); },
  calibBack() { if (st.step > 0) ACT.askExitCalib(); else show('main', 'b'); },
  askExitCalib() {
    modal({ icon: 'logout', title: 'Keluar dari Proses Kalibrasi', text: ['Anda Yakin untuk menghentikan proses kalibrasi? Progres tidak akan tersimpan dan tidak tercatat sebagai 1 cycle'], buttons: [['gr', 'Batalkan', 'close', 'closeModal'], ['r', 'Hentikan', 'check', 'goMain']] });
  },
  calibNext() {
    if (st.step < 3) {
      st.step++; sensorBase = st.step === 3 ? 18.4 : 6.1;
      const host = root.querySelector('.scr-host');
      const card = host.querySelector('.stepTx');
      if (card && !reduce) card.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-10px)' }], { duration: 140 }).onfinish = () => { rerender(); const n = root.querySelector('.stepTx'); n && n.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.2,.8,.2,1)' }); };
      else rerender();
    } else { st.numIn = '0'; show('calibInput', 'f'); }
  },
  calibInputBack() { st.step = 3; show('calib', 'b'); },
  askSource() {
    st.srcPick = st.source;
    const o = v => `<button class="opt${st.srcPick === v ? ' on' : ''}" data-a="pickSource" data-v="${v}" style="font-weight:600">${v}<span class="ck">${ic('check', 40)}</span></button>`;
    closeModal(true);
    const el = document.createElement('div'); el.className = 'ov';
    el.innerHTML = `<div class="mdl" style="gap:24px;padding:40px 32px 32px" role="dialog" aria-modal="true" aria-label="Sumber Data"><div class="h32">Sumber Data</div><div style="width:100%">${o('Sensor RS485')}${o('GPS RS485')}</div>
      <div class="row">${btn('r', 'Batalkan', 'close', 'closeModal')}${btn('p', 'Terapkan', 'check', 'applySource')}</div></div>`;
    root.appendChild(el);
  },
  pickSource(el) { st.srcPick = el.dataset.v; root.querySelectorAll('[data-a="pickSource"]').forEach(b => b.classList.toggle('on', b.dataset.v === st.srcPick)); },
  applySource() {
    const changed = st.srcPick !== st.source; st.source = st.srcPick; closeModal(); rerender();
    if (changed) toast(`Sumber Data berhasil diubah ke ${st.source}`);
  },
  editThreshold() { st.numIn = String(st.threshold); show('threshold', 'f'); },
  thresholdBack() { show('calib', 'b'); },
  openJt() { st.numIn = '0'; show('jt', 'f'); },
  openPause() { st.pauseSel = -1; show('pause', 'f'); },
  pickPause(el) {
    st.pauseSel = +el.dataset.i;
    root.querySelectorAll('[data-a="pickPause"]').forEach(b => b.classList.toggle('on', +b.dataset.i === st.pauseSel));
    const go = root.querySelector('[data-a="startPause"]'); if (go) go.removeAttribute('disabled');
  },
  startPause() { st.pauseIdx = st.pauseSel; st.pauseStart = Date.now(); show('pauseOn', 'u'); },
  endPause() { show('main', 'u'); },
  async openSettings() {
    modal({ icon: 'spin', title: 'Memuat Halaman Pengaturan', text: ['Halaman pengaturan sedang dimuat. Harap tunggu beberapa saat.'] });
    await wait(1100); S._scroll = 0; show('settings', 'f');
  },
  goSettings() { show('settings', 'b'); },
  toggle(el) { const k = el.dataset.k; st.set[k] = !st.set[k]; el.querySelector('.tog').classList.toggle('on', st.set[k]); el.setAttribute('aria-checked', st.set[k]); },
  edit(el, key) {
    const e = EDITS[key];
    st.edit = { key, val: e.t === 'num' ? String(e.get()) : e.get() };
    if (e.t === 'num') { st.numIn = String(e.get()); show('editNum', 'f'); }
    else if (e.t === 'text') { show('editText', 'f'); }
    else show('editList', 'f');
  },
  focusEdit() { if (kb.for !== 'edit') { openKb('edit'); rerender(); } },
  pickOpt(el) {
    st.edit.val = el.dataset.v;
    root.querySelectorAll('[data-a="pickOpt"]').forEach(b => b.classList.toggle('on', b.dataset.v === st.edit.val));
    const s = root.querySelector('[data-a="saveEdit"]'); if (s) s.toggleAttribute('disabled', st.edit.val === EDITS[st.edit.key].get());
  },
  saveEdit() { if (cur === 'editNum') st.edit.val = parseInt(st.numIn, 10) || 0; saveEdit(); },
  openReports() {
    if (!st.sdOk) {
      modal({ icon: 'sdAlert', disc: false, title: 'SD Card Tidak Terbaca', text: ['SD card perangkat ini tidak terbaca dan folder lokal tidak dapat ditampilkan. Silakan periksa SD card Anda dan coba lagi.'], buttons: [['r', 'Coba Lagi', 'refresh', 'retrySd']] });
      return;
    }
    show('reports', 'f');
  },
  async retrySd() {
    modal({ icon: 'spin', title: 'Membaca SD Card', text: ['Mohon tunggu sebentar.'] });
    await wait(1000); st.sdOk = true; show('reports', 'f');
  },
  goReports() { show('reports', 'b'); },
  openFolder(el) { st.folder = st.reports[+el.dataset.i]; show('folder', 'f'); },
  askDelAll() {
    modal({ icon: 'deleteForever', disc: false, title: 'Hapus Semua Folder', text: ['Anda yakin ingin menghapus semua folder dalam memori? Tindakan ini tidak dapat dibatalkan, dan semua data akan hilang secara permanen.'], buttons: [['gr', 'Batalkan', 'close', 'closeModal'], ['r', 'Hapus Semua', 'check', 'doDelAll']] });
  },
  doDelAll() {
    closeModal();
    const rows = [...root.querySelectorAll('.tr')];
    rows.forEach((r, i) => setTimeout(() => r.classList.add('gone'), i * 50));
    setTimeout(() => { st.reports = []; rerender(); }, rows.length * 50 + 260);
  },
  askDelOne() {
    modal({ icon: 'delete', disc: false, title: 'Hapus Folder Ini', text: ['Anda yakin ingin menghapus folder ini? Tindakan ini tidak dapat dibatalkan dan data dalam folder ini akan hilang secara permanen.'], buttons: [['gr', 'Batalkan', 'close', 'closeModal'], ['r', 'Hapus Folder', 'check', 'doDelOne']] });
  },
  doDelOne() { st.reports = st.reports.filter(r => r !== st.folder); show('reports', 'b'); toast('Folder berhasil dihapus'); }
};
function countUp(el, to) {
  if (reduce) { el.textContent = fThousand(to); return; }
  const t0 = performance.now(), d = 700;
  const f = t => { const p = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - p, 3); el.textContent = fThousand(Math.round(to * e)); if (p < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f); el.classList.add('flash');
}

/* ---------- events ---------- */
root.addEventListener('click', e => {
  const k = e.target.closest('[data-k]');
  if (k && k.classList.contains('key')) { keypadPress(k.dataset.k); return; }
  const kbk = e.target.closest('[data-kb]');
  if (kbk) { kbType(kbk.dataset.kb); return; }
  const a = e.target.closest('[data-a]');
  if (!a || a.disabled) return;
  const [name, arg] = a.dataset.a.split(':');
  if (ACT[name]) ACT[name](a, arg);
  else if (name === 'edit') ACT.edit(a, arg);
});
root.addEventListener('keydown', e => {
  const a = e.target.closest && e.target.closest('[role=button][data-a]');
  if (a && (e.key === 'Enter' || e.key === ' ') && e.target === a) { e.preventDefault(); a.click(); }
});
document.addEventListener('keydown', e => {
  if (e.target.closest && e.target.closest('input,textarea')) return;
  if (e.target.closest && e.target.closest('button') && !root.contains(e.target) && (e.key===' '||e.key==='Enter')) return;
  if (root.querySelector('.ov')) { if (e.key === 'Escape') { const c = root.querySelector('.ov [data-a="closeModal"]'); if (c) c.click(); } return; }
  if (kb.for) {
    if (e.key.length === 1 && !e.metaKey && !e.ctrlKey) { e.preventDefault(); kbType(e.key); }
    else if (e.key === 'Backspace') { e.preventDefault(); kbType('del'); }
    else if (e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); kbType('done'); }
    return;
  }
  if (root.querySelector('.kp')) {
    let k = null;
    if (/^[0-9]$/.test(e.key)) k = e.key; else if (e.key === 'Backspace') k = 'del'; else if (e.key === 'Enter') k = 'ok';
    if (k) {
      e.preventDefault(); keypadPress(k);
      const b = root.querySelector(`.key[data-k="${k}"]`); if (b) { b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 110); }
    }
  }
});

/* ---------- live ticking: clock, timers, sensors, distance ---------- */
setInterval(() => {
  const d = new Date();
  root.querySelectorAll('[data-clk="d"]').forEach(e => e.textContent = fDate(d));
  root.querySelectorAll('[data-clk="t"]').forEach(e => e.textContent = fTime(d));
  const du = root.querySelector('[data-dur]'); if (du) du.textContent = fDur(Date.now() - st.durStart);
  const p = root.querySelector('[data-pause]'); if (p) p.textContent = fDur(Date.now() - st.pauseStart);
  if (st.operator && st.status === 'Load') st.dist += 0.35;
  const di = root.querySelector('[data-v="dist"]'); if (di) di.textContent = fThousand(Math.floor(st.dist)).replace('.', ',');
}, 1000);
setInterval(() => {
  const cells = root.querySelectorAll('[data-sn]'); if (!cells.length) return;
  let sum = 0, n = 0;
  cells.forEach(c => { if (c.dataset.sn === 'c') return; const v = sensorBase + (Math.random() - 0.5) * 0.3; sum += v; n++; c.textContent = fDec(v); });
  const cu = root.querySelector('[data-sn="c"]'); if (cu) cu.textContent = fDec(sum / n);
}, 1400);

/* ---------- public API for the page around the device ---------- */
window.PMS = {
  theme(t) { st.themePref = t === 'light' ? 'Terang' : 'Gelap'; applyTheme(t); if (cur) rerender(); },
  restart() { const t = st.theme, tp = st.themePref; st = freshState(); st.theme = t; st.themePref = tp; root.querySelectorAll('.ov,.toast').forEach(o => o.remove()); boot(); },
  jump(ch) {
    root.querySelectorAll('.ov,.toast').forEach(o => o.remove());
    const login = () => { st.connected = true; if (!st.apiKey) st.apiKey = SAMPLE_KEY; };
    const op = () => { login(); st.operator = 'Aan Setiawan'; st.opId = '98989898'; };
    if (ch === 'setup') { const t = st.theme, tp = st.themePref; st = freshState(); st.theme = t; st.themePref = tp; show('connect', 'u'); }
    else if (ch === 'login') { login(); st.idIn = ''; show('login', 'u'); }
    else if (ch === 'main') { op(); show('main', 'u'); }
    else if (ch === 'calib') { op(); ACT.openCalib(); }
    else if (ch === 'jt') { op(); ACT.openJt(); }
    else if (ch === 'pause') { op(); ACT.openPause(); }
    else if (ch === 'settings') { login(); ACT.openSettings(); }
    else if (ch === 'reports') { login(); show('login', 'u'); setTimeout(ACT.openReports, 300); }
  },
  get screen() { return cur; }
};
function boot() {
  root.dataset.theme = st.theme;
  show('splash', 'none');
  setTimeout(() => { if (cur === 'splash') show('connect', 'u'); }, reduce ? 600 : 2600);
}
boot();
})();
