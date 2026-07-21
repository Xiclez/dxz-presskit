"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { SectionHeader } from "./ui/TechDeco";

// --- DATOS DE LA TERMINAL ---
const QA_DATA = [
  {
    q: "WHO IS THIS ARTIST SUPPORTED BY?",
    a: "As of today, Daxiklez has collaborated and is supported by various djs and producers from Chihuahua's electronic scene:\n\nLOS GRANDES * XPRESS * EDGAR LARDIZABAL * DIVIXXION * VPM * REY CALACA * ALEX LOZDUAR * CARLA ALBA * LUIS CONTRERAS * FOUNDER MUSIC * JACH * ZAMORANO * TOTA * VNZOR * BETO RAMOS * EVER TAPIA * BILLY KIMBER * KID OIZA * RAFFAR * DIASDEARIEL"
  }
  /*{
    q: "WHAT IS THE SONIC DIRECTIVE?",
    a: "Operating at the exact intersection of Melodic Techno and 90s Hardcore Gabber. The objective is structural: turning the dancefloor into a vessel for collective catharsis through high-contrast frequencies and relentless basslines."
  },
  {
    q: "CURRENT SYSTEM STATUS?",
    a: "STATUS: ACTIVE // LIVE.\nOPERATING BASE: Cuauhtémoc, Chihuahua.\nDIRECTIVE: Expanding the Techno Div. ethos into new warehouse spaces and finalizing upcoming studio transmissions for Q4 2026."
  }*/
];

// --- DATOS DE LOS VENUES ---
// Puedes reemplazar estos textos por URLs de imágenes de logos reales ("/logo-studiobar.png") 
// y cambiar la etiqueta <span> por <img> en el componente VenueCarousel.
const VENUES = [
  "[STUDIO BAR]",
  "EL CAMINO MEZCALERIA",
  "ZULU COCKTAIL&LOUNGE",
  "LA CERVE",
  "PRIVATE PARTIES"
];

export default function Validation() {
  return (
    <section id="validation" className="relative px-6 py-28 sm:px-10 lg:px-16">
      <SectionHeader index="04 //" title="Network" meta="SCENE ALLIANCES" />

      {/* Contenedor del "Escritorio de PC" */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-2">
        <VenueCarousel />
        <ChatTerminal />
      </div>
    </section>
  );
}

// ==========================================
// 1. COMPONENTE IZQUIERDO: VISOR DE VENUES
// ==========================================
function VenueCarousel() {
    const [index, setIndex] = useState(0);
  
    useEffect(() => {
      const interval = setInterval(() => {
        setIndex((prev) => (prev + 1) % VENUES.length);
      }, 3000); // Cambia cada 3 segundos
      return () => clearInterval(interval);
    }, []);
  
    return (
      <div className="flex flex-col border border-white/20 bg-black/40 backdrop-blur-md">
        {/* Barra de Ventana (Estilo SO) */}
        <div className="flex items-center gap-2 border-b border-white/20 bg-white/5 px-4 py-2">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
          </div>
          <span className="ml-2 font-mono text-[10px] text-white/40 uppercase tracking-widest">
            Venue_Database_Viewer.exe
          </span>
        </div>
  
        {/* Visor Glitch */}
        <div className="relative flex h-64 items-center justify-center overflow-hidden p-8 sm:h-80">
          {/* Rejilla de fondo */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              // 1. Contenedor EXTERNO: Solo maneja entrada y salida (Ciclo de vida definido)
              initial={{ opacity: 0, filter: "blur(10px) drop-shadow(0 0 20px red)", scale: 1.1 }}
              animate={{ opacity: 1, filter: "blur(0px) drop-shadow(0 0 0px red)", scale: 1 }}
              exit={{ opacity: 0, filter: "blur(10px) drop-shadow(0 0 20px blue)", scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 z-10 flex items-center justify-center"
            >
              <motion.div
                // 2. Contenedor INTERNO: Solo maneja el Glitch infinito
                animate={{ 
                  x: [0, -2, 2, 0, 0, 0],
                  skewX: [0, -2, 2, 0, 0, 0]
                }}
                transition={{ repeat: Infinity, repeatDelay: 2, duration: 0.2 }}
                className="text-center"
              >
                <span className="font-display text-4xl font-bold uppercase tracking-tighter text-white sm:text-5xl">
                  {VENUES[index]}
                </span>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    );
  }

// ==========================================
// 2. COMPONENTE DERECHO: TERMINAL CHATBOT
// ==========================================
function ChatTerminal() {
    const [qaIndex, setQaIndex] = useState(0);
    const [displayedQ, setDisplayedQ] = useState("");
    const [displayedA, setDisplayedA] = useState("");
    const [phase, setPhase] = useState<'typing-q' | 'wait-1' | 'typing-a' | 'wait-2' | 'clearing' | 'wait-3'>('typing-q');
    
    // Referencia para controlar el scroll del contenedor
    const scrollRef = useRef<HTMLDivElement>(null);
  
    // Efecto principal: Motor de typeo
    useEffect(() => {
      let timeout: NodeJS.Timeout;
      const currentQA = QA_DATA[qaIndex];
  
      if (phase === 'typing-q') {
        if (displayedQ.length < currentQA.q.length) {
          timeout = setTimeout(() => {
            setDisplayedQ(currentQA.q.slice(0, displayedQ.length + 1));
          }, 30);
        } else {
          timeout = setTimeout(() => setPhase('wait-1'), 400);
        }
      } 
      else if (phase === 'wait-1') {
        timeout = setTimeout(() => setPhase('typing-a'), 200);
      } 
      else if (phase === 'typing-a') {
        if (displayedA.length < currentQA.a.length) {
          timeout = setTimeout(() => {
            setDisplayedA(currentQA.a.slice(0, displayedA.length + 1));
          }, 20);
        } else {
          timeout = setTimeout(() => setPhase('wait-2'), 5000);
        }
      } 
      else if (phase === 'wait-2') {
        setPhase('clearing');
      } 
      else if (phase === 'clearing') {
        setDisplayedQ("");
        setDisplayedA("");
        setQaIndex((prev) => (prev + 1) % QA_DATA.length);
        setPhase('wait-3'); 
      }
      else if (phase === 'wait-3') {
        timeout = setTimeout(() => setPhase('typing-q'), 500); 
      }
  
      return () => clearTimeout(timeout);
    }, [phase, displayedQ, displayedA, qaIndex]);
  
    // Efecto secundario: Auto-scroll hacia abajo mientras escribe
    useEffect(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    }, [displayedQ, displayedA]);
  
    return (
      <div className="flex h-64 flex-col border border-[var(--color-accent)] bg-black/80 shadow-[0_0_15px_rgba(var(--color-accent-rgb),0.1)] sm:h-80">
        {/* Barra de Ventana */}
        <div className="flex items-center justify-between border-b border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 px-4 py-2">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-accent)]">
            root@daxiklez:~//query_engine
          </span>
          <span className="pulse-dot h-2 w-2 rounded-full bg-[var(--color-accent)]" />
        </div>
  
        {/* Contenedor de Texto con Auto-Scroll y Custom Scrollbar */}
        <div 
          ref={scrollRef}
          className="flex-grow overflow-y-auto p-5 sm:p-8 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:bg-[var(--color-accent)]/40 hover:[&::-webkit-scrollbar-thumb]:bg-[var(--color-accent)]/70 [&::-webkit-scrollbar-track]:bg-transparent"
        >
          <div className="font-mono text-sm leading-relaxed text-white sm:text-base">
            {/* Pregunta */}
            <div className="mb-4 text-[var(--color-accent)]">
              <span className="mr-2">&gt;</span>
              {displayedQ}
              {phase === 'typing-q' && <Cursor />}
            </div>
            
            {/* Respuesta */}
            <div className="whitespace-pre-wrap text-white/70">
              {displayedA}
              {(phase === 'typing-a' || phase === 'wait-2') && <Cursor />}
            </div>
          </div>
        </div>
      </div>
    );
  }

// Cursor parpadeante corregido (TypeScript Safe)
function Cursor() {
    return (
      <motion.span
        animate={{ opacity: [1, 1, 0, 0] }}
        transition={{ 
          repeat: Infinity, 
          duration: 0.8, 
          times: [0, 0.49, 0.5, 1] // Crea un corte duro a la mitad de la animación
        }}
        className="ml-1 inline-block h-[1.1em] w-2.5 translate-y-1 bg-current align-baseline"
      />
    );
  }