"use client";

import { motion } from "framer-motion";
import { Barcode, Bracket } from "./ui/TechDeco";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-dvh flex-col justify-center px-6 pt-24 sm:px-10 lg:px-16"
    >
      {/* top HUD readout */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-10 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/50"
      >
        <span className="flex items-center gap-2">
          <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-[--color-accent]" />
          SIGNAL // LIVE
        </span>
        <span>LAT 28.3988 · LON -106.9005</span>
        <span>REL 4.2.6</span>
      </motion.div>

      <div className="relative">
        <Bracket className="mb-5 block">ARTIST_PROFILE // TECHNO_DIV</Bracket>

        {/* Distressed / glitchy display name */}
        <motion.h1
          initial={{ opacity: 0, filter: "blur(12px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[19vw] font-bold uppercase leading-[0.82] tracking-tighter text-glow sm:text-[15vw] lg:text-[13rem]"
        >
          <span className="glitch block" data-text="DXZ">
            DAXIKLEZ
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-6 max-w-xl font-mono text-sm leading-relaxed text-white/70"
        >
          <span className="text-[--color-accent]">&gt;</span> MELODIC TECHNO ·
          HARDCORE GABBER · PROGRESSIVE HOUSE. 
          Transmitting from the underground since
          2026.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-10 flex flex-wrap items-center gap-6"
        >
          <SystemStartButton />
          <div className="flex flex-col gap-1 font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
            <span>STATUS: AVAILABLE_FOR_BOOKING</span>
            <span>Q3 2026 — OPEN DATES</span>
          </div>
        </motion.div>
      </div>

      {/* bottom-of-hero HUD strip */}
      <div className="absolute inset-x-6 bottom-8 flex items-end justify-between sm:inset-x-10 lg:inset-x-16">
        <div className="hidden flex-col gap-2 sm:flex">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
            SCROLL_TO_DECRYPT
          </span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="font-mono text-white/60"
          >
            ↓
          </motion.span>
        </div>
        <div className="flex flex-col items-end gap-2">
          <Barcode seed="DXZ-PRESSKIT-2026" height={30} />
          <span className="font-mono text-[10px] tracking-[0.3em] text-white/40">
            ID · 8842-DXZ-OI
          </span>
        </div>
      </div>
    </section>
  );
}

function SystemStartButton() {
  return (
    <a
      href="#bio"
      className="group relative inline-flex items-center gap-3 border border-white bg-transparent px-8 py-4 font-mono text-xs uppercase tracking-[0.3em] text-white transition-all duration-300 hover:bg-white hover:text-black box-glow"
    >
      {/* animated corner ticks */}
      <span className="absolute -left-px -top-px h-2 w-2 border-l border-t border-[--color-accent]" />
      <span className="absolute -right-px -bottom-px h-2 w-2 border-b border-r border-[--color-accent]" />
      <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[--color-accent] group-hover:bg-black" />
      SYSTEM_START
      <span className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </a>
  );
}
