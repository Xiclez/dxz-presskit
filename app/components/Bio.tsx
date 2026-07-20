"use client";

import { motion } from "framer-motion";
import { SectionHeader, TechFrame } from "./ui/TechDeco";

const DOSSIER: { k: string; v: string }[] = [
  { k: "DESIGNATION", v: "DAXIKLEZ / DXZ-02" },
  { k: "ORIGIN", v: "Cuauhtémoc, Chihuahua. MX" },
  { k: "CLASS", v: "Melodic Techno · Hardcore Gabber· Progressive House" },
  { k: "BPM_RANGE", v: "120 — 180" },
  { k: "ACTIVE_SINCE", v: "2026" },
  { k: "LABELS", v: "XCH INTERNATIONAL · AFTER X · PROYECTO LOS GRANDES" },
];

const LOG_LINES: string[] = [
  "> initializing daxiklez_bio.dat ...",
  "> decrypting ...........  [OK]",
  "",
  "Orvil Ibarra (a.k.a. 'Daxiklez') is a DJ, VJ, and producer operating",
  "at the intersection of Melodic Techno and the raw energy of",
  "90s Makina and Hardcore gabber. His sets are an audio-visual",
  "narrative — combining emotional depth, rhythmic intensity,",
  "and atmospheres that turn the dancefloor into a vessel for catharsis.",
  "",
  "Hailing from Cuauhtémoc, Chihuahua, his sound has evolved from",
  "Synthwave sequences to frequencies inspired by global underground",
  "pioneers — always transcendent, always in motion.",
  "",
  "> end_of_transmission_",
];

export default function Bio() {
  return (
    <section id="bio" className="relative px-6 py-28 sm:px-10 lg:px-16">
      <SectionHeader index="01 //" title="Bio_Dossier" meta="CLASSIFIED · LVL_2" />

      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        {/* Terminal readout — reveals line-by-line */}
        <TechFrame className="scanlines overflow-hidden border border-white/15 bg-black/60 backdrop-blur-sm">
          <div className="flex items-center gap-2 border-b border-white/15 bg-white/5 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-[--color-accent]" />
            <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
              /var/log/dxz.bio
            </span>
          </div>

          <div className="space-y-1 p-5 font-mono text-[13px] leading-relaxed sm:p-7">
            {LOG_LINES.map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ delay: i * 0.09, duration: 0.35 }}
                className={
                  line.startsWith(">")
                    ? "text-[--color-accent]/90"
                    : line === ""
                      ? "h-3"
                      : "text-white/80"
                }
              >
                {line || " "}
                {i === LOG_LINES.length - 1 && (
                  <span className="caret ml-1 inline-block h-3.5 w-2 translate-y-0.5 bg-white" />
                )}
              </motion.p>
            ))}
          </div>
        </TechFrame>

        {/* Spec sheet */}
        <div className="flex flex-col gap-px border border-white/15 bg-white/10">
          {DOSSIER.map((row, i) => (
            <motion.div
              key={row.k}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="flex items-center justify-between gap-4 bg-black px-4 py-3.5"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
                {row.k}
              </span>
              <span className="text-right font-mono text-xs text-white/90">
                {row.v}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
