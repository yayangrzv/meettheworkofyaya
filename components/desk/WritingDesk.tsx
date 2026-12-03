"use client";

import { useLang } from "@/lib/lang-context";
import { writingPosts } from "@/lib/data";
import DeskPage from "./DeskPage";

export default function WritingDesk() {
  const { lang, t } = useLang();
  return (
    <DeskPage
      title={{ en: "Writing", id: "Tulisan" }}
      intro={{
        en: "Notes I write down after a project, so the lessons don't stay in my head.",
        id: "Catatan yang aku tulis setelah project selesai, supaya pelajarannya nggak cuma tinggal di kepala.",
      }}
    >
      <div className="dp-list">
        {writingPosts.map((post, i) => (
          <a key={i} href={post.href} target="_blank" rel="noopener noreferrer" className="dp-row">
            <span className="dp-meta">{post.date}</span>
            <span className="dp-row-main">
              <span className="dp-row-title">{t(post.title)}</span>
              <span className="dp-row-body">{t(post.excerpt)}</span>
            </span>
            <span className="dp-meta dp-right">
              {post.readTime} {lang === "en" ? "read" : "baca"} ↗
            </span>
          </a>
        ))}
      </div>
      <a className="dp-more" href="https://medium.com/@yayangrzv" target="_blank" rel="noopener noreferrer">
        {lang === "en" ? "more on medium.com/@yayangrzv ↗" : "lainnya di medium.com/@yayangrzv ↗"}
      </a>
    </DeskPage>
  );
}
