"use client";

import Image from "next/image";
import { motion, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { useLang } from "@/lib/lang-context";
import type { Localized } from "@/lib/types";

type ArtifactKind = "screenshot" | "file" | "browser" | "checklist";

function CardBody({ kind, image }: { kind: ArtifactKind; image?: string }) {
  if (image) {
    return (
      <div className="h-full w-full overflow-hidden rounded-[10px]">
        <Image
          src={image}
          alt=""
          width={160}
          height={160}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if (kind === "file") {
    return (
      <div className="flex h-full w-full flex-col justify-between p-3">
        <span className="text-lg">📄</span>
        <div>
          <p className="font-mono text-[10px] leading-tight text-ink">responsive spec</p>
          <p className="font-mono text-[9px] leading-tight text-mut">v3 · PDF</p>
        </div>
      </div>
    );
  }

  if (kind === "browser") {
    return (
      <div className="flex h-full w-full flex-col overflow-hidden rounded-[10px]">
        <div className="flex items-center gap-1 border-b border-line/70 bg-black/5 px-2 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#e0a09a]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#e2cf9a]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#a9c4a4]" />
        </div>
        <div className="flex flex-1 flex-col justify-center gap-1 p-2.5">
          <p className="font-mono text-[9px] text-mut">datahive.id</p>
          <p className="text-[11px] font-medium leading-tight text-ink">Datahive</p>
          <p className="text-[9px] leading-tight text-mut">data lakehouse</p>
        </div>
      </div>
    );
  }

  // checklist
  return (
    <div className="flex h-full w-full flex-col justify-center gap-1.5 p-3 font-mono text-[9px] text-ink">
      <p>tokens documented ✓</p>
      <p>contrast checked ✓</p>
      <p className="text-mut">write the case study ☐</p>
    </div>
  );
}

export default function ArtifactCard({
  kind,
  caption,
  rotation,
  position,
  depth,
  image,
  mouseX,
  mouseY,
}: {
  kind: ArtifactKind;
  caption: Localized;
  rotation: number;
  position: { top?: string; bottom?: string; left?: string; right?: string };
  depth: number;
  image?: string;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}) {
  const { t } = useLang();
  const reduceMotion = useReducedMotion();

  const translateX = useTransform(mouseX, (v) => v * depth * (reduceMotion ? 0 : 1));
  const translateY = useTransform(mouseY, (v) => v * depth * (reduceMotion ? 0 : 1));

  return (
    <motion.div
      className="group absolute hidden h-24 w-24 lg:block"
      style={{ ...position, x: translateX, y: translateY, rotate: rotation }}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.6, delay: 0.15 * depth }}
      whileHover={reduceMotion ? undefined : { scale: 1.06, rotate: 0 }}
    >
      <div className="glass h-full w-full !rounded-xl !p-0">
        <CardBody kind={kind} image={image} />
      </div>
      <span className="pointer-events-none absolute left-1/2 top-full mt-2 w-max -translate-x-1/2 rounded-md bg-[var(--panel)] px-2 py-1 font-mono text-[9px] uppercase tracking-wide text-mut opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
        {t(caption)}
      </span>
    </motion.div>
  );
}
