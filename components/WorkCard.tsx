"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLang } from "@/lib/lang-context";
import type { Project } from "@/lib/types";
import Placeholder from "./Placeholder";

export default function WorkCard({ project }: { project: Project }) {
  const { t } = useLang();

  return (
    <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2, ease: "easeOut" }}>
      <Link
        href={`/work/${project.slug}`}
        className="glass block h-full overflow-hidden !p-0 transition-shadow hover:shadow-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        <Placeholder label={project.gridSlotLabel} className="!rounded-none" />
        <div className="space-y-3 p-5">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-lg font-medium tracking-[-0.03em]">{project.title}</h3>
            <span className="shrink-0 font-mono text-[11px] text-mut">{project.metaShort}</span>
          </div>
          <p className="text-sm leading-relaxed text-sub">{t(project.blurb)}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-mut"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
