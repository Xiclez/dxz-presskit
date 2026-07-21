"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BOOT_LOGS = [
  "INITIALIZING KERNEL...",
  "PROBING CPU: AMD RYZEN THREADRIPPER... [OK]",
  "ALLOCATING MEMORY PAGES... 64GB CONFIGURED",
  "MOUNTING VFS: ROOT FILESYSTEM",
  "LOADING ACPI MODULES...",
  "STARTING UDEV SYSTEM_DEVICE_MANAGER... [OK]",
  "MOUNTING /DEV/SDA1... [EXT4_FS]",
  "CHECKING DISK QUOTAS... [OK]",
  "INITIALIZING NETWORK INTERFACES...",
  "BRINGING UP ETH0... [10GBPS FULL DUPLEX]",
  "BRINGING UP WLAN0... [MONITOR MODE ENABLED]",
  "LOADING TCP/IP STACK... [OK]",
  "BYPASSING LOCAL FIREWALL RULES...",
  "ESTABLISHING SECURE UPLINK TO CHIHUAHUA_NODE...",
  "ENCRYPTING TRAFFIC (AES-256-GCM)... [OK]",
  "STARTING AUDIO SUBSYSTEM...",
  "LOADING ALSA DRIVERS... [OK]",
  "INITIALIZING JACK AUDIO CONNECTION KIT...",
  "SETTING SAMPLE RATE TO 96000HZ... [OK]",
  "SETTING BUFFER SIZE TO 64 SAMPLES... [OK]",
  "DETECTING USB AUDIO DEVICES...",
  "FOUND: ALLEN & HEATH XONE:96... [ATTACHED]",
  "FOUND: PIONEER CDJ-3000 (PORT 1)... [LINKED]",
  "FOUND: PIONEER CDJ-3000 (PORT 2)... [LINKED]",
  "FOUND: PIONEER CDJ-3000 (PORT 3)... [LINKED]",
  "DETECTING MIDI INTERFACES...",
  "FOUND: ELEKTRON OCTATRACK MKII... [SYNCED]",
  "FOUND: ROLAND TR-909... [SYNCED]",
  "FOUND: ROLAND TB-303... [SYNCED]",
  "FOUND: MOOG SUB 37... [SYNCED]",
  "FOUND: ABLETON PUSH 3... [SYNCED]",
  "LOADING SYNTHESIS_DRIVERS... [OK]",
  "MOUNTING VIRTUAL INSTRUMENT LIBRARIES...",
  "CHECKING VST3 DIRECTORIES... [OK]",
  "LOADING NEURO_LINK PROTOCOLS...",
  "CALIBRATING BASS FREQUENCIES... [SUB: 30HZ]",
  "CALIBRATING MID FREQUENCIES... [OK]",
  "CALIBRATING HIGH FREQUENCIES... [OK]",
  "SYNCING GLOBAL CLOCK TO 135.00 BPM...",
  "SYNCING GLOBAL CLOCK TO 138.00 BPM...",
  "SYNCING GLOBAL CLOCK TO 142.00 BPM... [LOCKED]",
  "ANALYZING VENUE ACOUSTICS... [REVERB TIME: 1.2S]",
  "APPLYING ROOM CORRECTION EQ... [OK]",
  "LOADING LIGHTING PROTOCOLS (DMX512)...",
  "CONNECTING TO LASER CONTROL DAEMON... [OK]",
  "INITIALIZING STROBE ARRAYS... [STANDBY]",
  "LOADING VISUAL ENGINE (WEBGL)...",
  "ALLOCATING VRAM FOR HUD... [8GB RESERVED]",
  "DECRYPTING PRESS_ASSETS...",
  "EXTRACTING IMAGES... [OK]",
  "EXTRACTING AUDIO STEMS... [OK]",
  "LOADING FRONTEND REACT_MODULES...",
  "INJECTING FRAMER_MOTION MODULES...",
  "COMPILING CSS TAILWIND UTILITIES...",
  "VERIFYING COMPONENT TREE... [OK]",
  "CHECKING CACHE INTEGRITY... [OK]",
  "STARTING BACKGROUND PROCESSES...",
  "DAEMON: GHOST_PROTOCOL [RUNNING]",
  "DAEMON: VOID_TRANSMISSION [RUNNING]",
  "DAEMON: BLACK_CHAMBER_UPLINK [RUNNING]",
  "VERIFYING OPERATOR CREDENTIALS...",
  "OPERATOR IDENTITY: DAXIKLEZ [CONFIRMED]",
  "ACCESS LEVEL: ROOT [GRANTED]",
  "FINALIZING SYSTEM BOOT SEQUENCE...",
  "SYSTEM READY."
];

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [logs, setLogs] = useState<string[]>([]);
  const [phase, setPhase] = useState<'booting' | 'loading' | 'done'>('booting');
  const [progress, setProgress] = useState(0);

  // Fase 1: Simulación de texto de consola Linux rápido
  useEffect(() => {
    if (phase !== 'booting') return;

    let currentIndex = 0;
    const interval = setInterval(() => {
      setLogs((prev) => [...prev, BOOT_LOGS[currentIndex]]);
      currentIndex++;

      if (currentIndex >= BOOT_LOGS.length) {
        clearInterval(interval);
        setTimeout(() => setPhase('loading'), 300); // Pausa breve antes de mostrar el logo
      }
    }, 35); // <-- Bajamos a 35ms para que los 65 comandos pasen rápido y no aburran

    return () => clearInterval(interval);
  }, [phase]);

  // Fase 2: Barra de carga + Logo
  useEffect(() => {
    if (phase !== 'loading') return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 15) + 5; 
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => setPhase('done'), 600);
          return 100;
        }
        return next;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [phase]);

  // Fase 3: Desmontar componente
  useEffect(() => {
    if (phase === 'done') {
      onComplete(); 
    }
  }, [phase, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0, 
        filter: "blur(20px)",
        scale: 1.1 
      }}
      transition={{ duration: 1, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black font-mono text-white overflow-hidden"
    >
      {/* Glitch Overlay Constante */}
      <motion.div 
        animate={{ 
          x: [0, -3, 3, -1, 1, 0],
          opacity: [1, 0.8, 1, 0.9, 1]
        }}
        transition={{ repeat: Infinity, duration: 0.2, repeatDelay: 3 }}
        className="absolute inset-0 pointer-events-none z-50 scanlines"
      />

      {phase === 'booting' && (
        <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 pb-20">
          {/* El .slice(-25) asegura que solo se muestren las últimas 25 líneas, simulando el scroll */}
          {logs.slice(-25).map((log, i) => (
            <motion.div 
              key={logs.length - 25 + i} // Para mantener la key única durante el slice
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[10px] sm:text-xs text-[var(--color-accent)] leading-tight uppercase tracking-widest mb-1"
            >
              <span className="text-white/50 mr-2">
                [{ ((logs.length - 25 + i) * 0.134).toFixed(3) }]
              </span> 
              {log}
            </motion.div>
          ))}
          <span className="mt-2 h-3 w-2 bg-white animate-pulse" />
        </div>
      )}

      {phase === 'loading' && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            skewX: [0, -5, 5, 0, 0],
            filter: ["blur(10px) drop-shadow(0 0 20px red)", "blur(0px) drop-shadow(0 0 0px red)"]
          }}
          transition={{ duration: 0.5 }}
          className="relative flex flex-col items-center w-full max-w-sm px-10"
        >
          {/* LOGO FIX: Se eliminaron 'invert grayscale' para respetar el PNG blanco puro */}
          <img 
            src="https://res.cloudinary.com/dn4m0kr7j/image/upload/v1784594922/DXZ_j03wyn.png" 
            alt="DAXIKLEZ LOGO" 
            className="w-full h-auto mb-8 opacity-100 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]"
          />

          {/* Loading Bar */}
          <div className="w-full h-[2px] bg-white/20 relative overflow-hidden mt-4">
            <motion.div 
              className="absolute left-0 top-0 h-full bg-[var(--color-accent)]"
              animate={{ width: `${progress}%` }}
              transition={{ ease: "linear", duration: 0.2 }}
            />
          </div>
          
          <div className="w-full flex justify-between mt-3 text-[10px] uppercase tracking-[0.3em] text-white/50">
            <span>SYS_LOAD</span>
            <span className="text-[var(--color-accent)]">{progress}%</span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}