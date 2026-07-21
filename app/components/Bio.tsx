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
        {/* Agregamos "group" al TechFrame */}
        <TechFrame className="group scanlines overflow-hidden border border-white/15 bg-black/60 backdrop-blur-sm">
          <div className="flex items-center gap-2 border-b border-white/15 bg-white/5 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-[--color-accent]" />
            <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
              /var/log/dxz.bio
            </span>
          </div>

          {/* Imagen de la Terminal */}
          <div className="relative h-48 w-full overflow-hidden border-b border-white/15 sm:h-64">
            <img 
              src="https://res.cloudinary.com/dn4m0kr7j/image/upload/v1784599613/27_de_junio_daxiklez_.Detr%C3%A1s_de_cada_gran_atm%C3%B3sfera_hay_un_gran_esfuerzo._%EF%B8%8F_aparte_de_ser_2_diaokj.jpg" 
              alt="Daxiklez Live"
              className="h-full w-full object-cover transition-all duration-500 sm:grayscale sm:opacity-70 group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100"
            />
            {/* Decoración HUD */}
            <div className="absolute bottom-2 left-2 flex items-center gap-2">
               <span className="pulse-dot h-2 w-2 rounded-full bg-[--color-accent]" />
               <span className="font-mono text-[9px] uppercase tracking-widest text-[--color-accent] drop-shadow-md">
                 UPLINK_ESTABLISHED
               </span>
            </div>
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
                {line || " "}
                {i === LOG_LINES.length - 1 && (
                  <span className="caret ml-1 inline-block h-3.5 w-2 translate-y-0.5 bg-white" />
                )}
              </motion.p>
            ))}
          </div>
        </TechFrame>

        {/* Spec sheet */}
        {/* Agregamos "group" y "overflow-hidden" al contenedor */}
        <div className="group flex flex-col gap-px overflow-hidden border border-white/15 bg-white/10">
          
          {/* Imagen del Dossier */}
          <div className="relative h-48 w-full overflow-hidden bg-black sm:h-56">
            <img 
              src="https://res.cloudinary.com/dn4m0kr7j/image/upload/v1784599891/Firefly_wdn5p8.jpg" 
              alt="Daxiklez Profile"
              className="h-full w-full object-cover transition-all duration-500 sm:grayscale sm:opacity-70 group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100"
            />
            {/* Etiqueta HUD */}
            <div className="absolute right-2 top-2 border border-white/20 bg-black/80 px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-white">
              IMG_REF: 001_A
            </div>
          </div>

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