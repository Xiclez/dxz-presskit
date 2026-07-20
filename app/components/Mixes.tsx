"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./ui/TechDeco";

type Mix = {
  id: string;
  title: string;
  venue: string;
  duration: string;
  bpm: string;
  date: string;
};

const MIXES: Mix[] = [
  { id: "MX_001", title: "NULL_SECTOR — LIVE", venue: "Berghain, DE", duration: "72:14", bpm: "134", date: "2026.05" },
  { id: "MX_002", title: "BLACK CHAMBER", venue: "Dekmantel, NL", duration: "58:40", bpm: "138", date: "2026.03" },
  { id: "MX_003", title: "IRON LITURGY", venue: "Mutek, MX", duration: "64:02", bpm: "132", date: "2025.11" },
  { id: "MX_004", title: "VOID TRANSMISSION", venue: "Warehouse 9, UK", duration: "81:27", bpm: "140", date: "2025.09" },
  { id: "MX_005", title: "GHOST PROTOCOL", venue: "Studio Session", duration: "45:11", bpm: "128", date: "2025.06" },
  { id: "MX_006", title: "TERMINAL VELOCITY", venue: "Boiler Room", duration: "67:33", bpm: "142", date: "2025.02" },
];

export default function Mixes() {
  return (
    <section id="mixes" className="relative px-6 py-28 sm:px-10 lg:px-16">
      <SectionHeader index="02 //" title="Mixes_Archive" meta="06 UNITS INDEXED" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MIXES.map((mix, i) => (
          <MixCard key={mix.id} mix={mix} index={i} />
        ))}
      </div>
    </section>
  );
}

function MixCard({ mix, index }: { mix: Mix; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ delay: (index % 3) * 0.08, duration: 0.5 }}
      className="group relative flex cursor-pointer flex-col justify-between border border-dashed border-white/30 bg-black/50 p-5 backdrop-blur-sm transition-colors duration-200 hover:border-solid hover:bg-white hover:text-black"
    >
      {/* solid corner ticks that flip on hover */}
      <span className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-white group-hover:border-black" />
      <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-white group-hover:border-black" />

      <div className="mb-8 flex items-start justify-between">
        <span className="font-mono text-[10px] tracking-[0.25em] text-white/40 group-hover:text-black/50">
          {mix.id}
        </span>
        <span className="font-mono text-[10px] tracking-[0.25em] text-white/40 group-hover:text-black/50">
          {mix.date}
        </span>
      </div>

      <div>
        <h3 className="font-display text-xl font-bold uppercase leading-tight tracking-tight">
          {mix.title}
        </h3>
        <p className="mt-1 font-mono text-xs text-white/50 group-hover:text-black/60">
          {mix.venue}
        </p>
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-4 font-mono text-[11px] uppercase tracking-[0.2em] group-hover:border-black/20">
        <span className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 border border-current group-hover:bg-black" />
          {mix.bpm} BPM
        </span>
        <span className="flex items-center gap-2">
          {mix.duration}
          <span className="transition-transform duration-200 group-hover:translate-x-1">
            ▶
          </span>
        </span>
      </div>

      {/* faux waveform */}
      <div className="mt-4 flex items-end gap-[2px] opacity-40 group-hover:opacity-100">
        {Array.from({ length: 32 }).map((_, i) => {
          const h = 4 + ((i * 7 + index * 3) % 5) * 4 + ((i * 13) % 3) * 3;
          return (
            <span
              key={i}
              className="flex-1 bg-current"
              style={{ height: h }}
            />
          );
        })}
      </div>
    </motion.article>
  );
}
