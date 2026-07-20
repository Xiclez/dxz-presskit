"use client";

import { motion } from "framer-motion";
import { SectionHeader, Crosshair } from "./ui/TechDeco";

type Shot = {
  id: string;
  credit: string;
  tag: string;
  span: string;
  gradient: string;
};

// Placeholder press shots rendered as procedural HUD panels (no external
// assets required). Swap `gradient` for real <Image> sources when available.
const SHOTS: Shot[] = [
  { id: "IMG_01", credit: "© K. VOSS", tag: "LIVE / BERLIN", span: "sm:col-span-2 sm:row-span-2", gradient: "from-white/20 via-white/5 to-black" },
  { id: "IMG_02", credit: "© M. REYES", tag: "PORTRAIT", span: "", gradient: "from-white/10 to-black" },
  { id: "IMG_03", credit: "© STUDIO NULL", tag: "STAGE", span: "", gradient: "from-white/[0.14] via-black to-white/5" },
  { id: "IMG_04", credit: "© A. HALE", tag: "BACKSTAGE", span: "sm:col-span-2", gradient: "from-black via-white/10 to-black" },
  { id: "IMG_05", credit: "© DXZ", tag: "STILL", span: "", gradient: "from-white/[0.08] to-black" },
];

export default function Gallery() {
  return (
    <section id="press" className="relative px-6 py-28 sm:px-10 lg:px-16">
      <SectionHeader index="03 //" title="Press_Gallery" meta="ASSETS · HI-RES ON REQUEST" />

      <div className="grid auto-rows-[180px] grid-cols-1 gap-4 sm:grid-cols-3 sm:auto-rows-[200px]">
        {SHOTS.map((shot, i) => (
          <motion.figure
            key={shot.id}
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{ delay: (i % 3) * 0.1, duration: 0.5 }}
            className={`group relative overflow-hidden border border-white/15 ${shot.span}`}
          >
            {/* image surface (placeholder) */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${shot.gradient} transition-transform duration-500 group-hover:scale-105`}
            />
            <div className="scanlines absolute inset-0" />

            {/* tech corners */}
            <span className="absolute left-2 top-2 h-4 w-4 border-l border-t border-white/70" />
            <span className="absolute right-2 top-2 h-4 w-4 border-r border-t border-white/70" />
            <span className="absolute bottom-2 left-2 h-4 w-4 border-b border-l border-white/70" />
            <span className="absolute bottom-2 right-2 h-4 w-4 border-b border-r border-white/70" />
            <Crosshair className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            {/* labels */}
            <figcaption className="absolute inset-x-3 bottom-3 flex items-end justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-white/70">
              <span>{shot.id}</span>
              <span className="text-white/40">{shot.credit}</span>
            </figcaption>
            <span className="absolute left-3 top-4 font-mono text-[10px] uppercase tracking-[0.25em] text-white/50">
              {shot.tag}
            </span>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
