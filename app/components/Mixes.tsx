"use client";

import { motion } from "framer-motion";
import { useState, useRef, useEffect, ChangeEvent } from "react";
import { SectionHeader } from "./ui/TechDeco";

type Mix = {
  id: string;
  title: string;
  venue: string;
  duration: string;
  bpm: string;
  date: string;
  youtubeUrl: string;
  audioUrl: string;
};

const MIXES: Mix[] = [
  { id: "MX_001", title: "MUSIC FOR GROWN-UPS", venue: "StudioBar, CUU", duration: "72:00", bpm: "126", date: "2026.06", youtubeUrl: "https://www.youtube.com/watch?v=oZQq50bFDKo", audioUrl: "https://res.cloudinary.com/dn4m0kr7j/video/upload/v1784585513/DXZ_M%C3%BAsica_de_Se%C3%B1ores_Vol._I_StudioBar_brx1gk.mp3" },
  { id: "MX_002", title: "ATMOS/EXP TECHNO", venue: "LaCerve, CUU", duration: "51:24", bpm: "128", date: "2026.04", youtubeUrl: "https://www.youtube.com/watch?v=HsiEX3mhsXc", audioUrl: "https://res.cloudinary.com/dn4m0kr7j/video/upload/v1784587792/DaXikleZ_Atmospheric_Experimental_Techno_DJ_Set_orwj93.mp3" },
  { id: "MX_003", title: "HARDCORE/GABBER/MAKINA", venue: "DXZ Sesh", duration: "100:27", bpm: "180", date: "2026.01", youtubeUrl: "https://www.youtube.com/watch?v=rnR3X-zN_IA", audioUrl: "https://res.cloudinary.com/dn4m0kr7j/video/upload/v1784588500/DXZ_LIVE_DJ_VJ_SET_OG_HARDCOREGABBERMAKINA_online-audio-converter.com_jhmvbn.mp3" },
  { id: "MX_004", title: "AMBIENT SYNTHWAVE", venue: "Galeria 7Firma, CUU", duration: "58:42", bpm: "105", date: "2025.05", youtubeUrl: "https://www.youtube.com/watch?v=FfCmQE4Tx5s", audioUrl: "https://res.cloudinary.com/dn4m0kr7j/video/upload/v1784589060/DaXikleZ_Live_at_Galer%C3%ADa_7Firma_Ambient_Synthwave_Set_antqtf.mp3" },
  { id: "MX_005", title: "AFTER X PROG HOUSE", venue: "Zulu Coctail&Lounge, CUU", duration: "141:56", bpm: "120", date: "2025.06", youtubeUrl: "https://www.youtube.com/@FADEXLabs", audioUrl: "https://res.cloudinary.com/dn4m0kr7j/video/upload/v1784589266/Daxiklez_Zulu_afterx270626_online-audio-converter.com_ctrnwz.mp3" },
  //{ id: "MX_006", title: "TERMINAL VELOCITY", venue: "Boiler Room", duration: "67:33", bpm: "142", date: "2025.02", youtubeUrl: "https://youtube.com", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" },
];

export default function Mixes() {
  // Estado global para saber qué Mix se está reproduciendo
  const [activeMixId, setActiveMixId] = useState<string | null>(null);

  return (
    <section id="mixes" className="relative px-6 py-28 sm:px-10 lg:px-16">
      <SectionHeader index="03 //" title="Mixes_Archive" meta="06 UNITS INDEXED" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MIXES.map((mix, i) => (
          <MixCard 
            key={mix.id} 
            mix={mix} 
            index={i} 
            activeMixId={activeMixId}
            setActiveMixId={setActiveMixId}
          />
        ))}
      </div>
    </section>
  );
}

function MixCard({ 
  mix, 
  index, 
  activeMixId, 
  setActiveMixId 
}: { 
  mix: Mix; 
  index: number;
  activeMixId: string | null;
  setActiveMixId: (id: string | null) => void;
}) {
  const [cardState, setCardState] = useState<'idle' | 'menu' | 'player'>('idle');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds)) return "00:00";
    const m = Math.floor(timeInSeconds / 60).toString().padStart(2, "0");
    const s = Math.floor(timeInSeconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  useEffect(() => {
    if (activeMixId !== mix.id && isPlaying && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, [activeMixId, isPlaying, mix.id]);

  const handleCardClick = () => {
    if (cardState === 'idle') {
      setCardState('menu');
    } else if (cardState === 'menu') {
      setCardState('idle'); 
    }
  };

  const handlePlayBrowser = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCardState('player');
    setActiveMixId(mix.id);
    if (audioRef.current) {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const togglePlayPause = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        setActiveMixId(mix.id);
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const handleAudioUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      setAudioDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e: ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    const newTime = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ delay: (index % 3) * 0.08, duration: 0.5 }}
      onClick={handleCardClick}
      className={`group relative flex flex-col justify-between border border-dashed border-white/30 bg-black/50 p-5 backdrop-blur-sm transition-colors duration-200 overflow-hidden ${
        cardState === 'idle' ? 'cursor-pointer hover:border-solid hover:bg-white hover:text-black' : ''
      }`}
    >
      <audio
        ref={audioRef}
        src={mix.audioUrl}
        onTimeUpdate={handleAudioUpdate}
        onLoadedMetadata={handleAudioUpdate}
        onEnded={() => setIsPlaying(false)}
      />

      <span className={`absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 transition-colors ${cardState === 'idle' ? 'border-white group-hover:border-black' : 'border-white/50'}`} />
      <span className={`absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 transition-colors ${cardState === 'idle' ? 'border-white group-hover:border-black' : 'border-white/50'}`} />

      <div className={`transition-all duration-300 flex flex-col h-full ${cardState === 'menu' ? 'blur-md grayscale opacity-20' : 'opacity-100'}`}>
        
        {/* Top Info FIX: Condicionado a isPlaying */}
        <div className="mb-8 flex items-start justify-between">
          <span className={`font-mono text-[10px] tracking-[0.25em] transition-colors ${
            cardState === 'idle' 
              ? 'text-white/40 group-hover:text-black/50' 
              : (cardState === 'player' && isPlaying) 
                ? 'text-[var(--color-accent)]' 
                : 'text-white/40'
          }`}>
            {cardState === 'player' && isPlaying ? '>>> PLAYING' : mix.id}
          </span>
          <span className={`font-mono text-[10px] tracking-[0.25em] transition-colors ${cardState === 'idle' ? 'text-white/40 group-hover:text-black/50' : 'text-white/40'}`}>
            {mix.date}
          </span>
        </div>

        {/* Title Area */}
        <div className="flex-grow">
          <h3 className="font-display text-xl font-bold uppercase leading-tight tracking-tight">
            {mix.title}
          </h3>
          <p className={`mt-1 font-mono text-xs transition-colors ${cardState === 'idle' ? 'text-white/50 group-hover:text-black/60' : 'text-white/50'}`}>
            {mix.venue}
          </p>
        </div>

        {/* Bottom Controls */}
        <div className={`mt-8 flex flex-col border-t pt-4 font-mono transition-colors ${cardState === 'idle' ? 'border-white/15 group-hover:border-black/20' : 'border-white/15'}`}>
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em]">
            <span className="flex items-center gap-2">
              <span className={`inline-block h-2 w-2 border ${cardState === 'player' && isPlaying ? 'bg-[var(--color-accent)] border-[var(--color-accent)] animate-pulse' : 'border-white/40'} ${cardState === 'idle' ? 'group-hover:bg-black group-hover:border-black' : ''}`} />
              {mix.bpm} BPM
            </span>
            
            <div className="flex items-center gap-3">
              <span>
                {cardState === 'player' ? `${formatTime(currentTime)} / ${mix.duration}` : mix.duration}
              </span>
              {cardState === 'player' ? (
                <button onClick={togglePlayPause} className="hover:text-[var(--color-accent)] p-1 cursor-pointer text-base">
                  {isPlaying ? '⏸' : '▶'}
                </button>
              ) : (
                <span className="transition-transform duration-200 group-hover:translate-x-1">▶</span>
              )}
            </div>
          </div>

          {/* Progress Slider */}
          {cardState === 'player' && (
            <input
              type="range"
              min={0}
              max={audioDuration || 100}
              value={currentTime}
              onChange={handleSeek}
              onClick={(e) => e.stopPropagation()}
              className="mt-4 w-full h-[2px] cursor-pointer appearance-none bg-white/20 outline-none accent-[var(--color-accent)] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-2 [&::-webkit-slider-thumb]:h-2 [&::-webkit-slider-thumb]:bg-white"
            />
          )}

          {/* Dynamic Waveform */}
          <div className={`mt-4 flex h-6 items-end gap-[2px] transition-opacity ${cardState === 'idle' ? 'opacity-40 group-hover:opacity-100' : 'opacity-100'}`}>
            {Array.from({ length: 32 }).map((_, i) => {
              const baseScale = 0.2 + ((i * 7 + index * 3) % 5) * 0.15 + ((i * 13) % 3) * 0.1;
              return (
                <motion.span
                  key={i}
                  className="flex-1 h-full origin-bottom bg-white/40"
                  initial={{ scaleY: baseScale }}
                  animate={{
                    scaleY: (cardState === 'player' && isPlaying) 
                      ? [baseScale, Math.min(1, baseScale * 2.5), baseScale * 0.5, baseScale] 
                      : baseScale,
                  }}
                  transition={{
                    duration: 0.4 + (i % 5) * 0.1,
                    repeat: (cardState === 'player' && isPlaying) ? Infinity : 0,
                    ease: "easeInOut",
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* OVERLAY */}
      {cardState === 'menu' && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-black/70 p-6 backdrop-blur-md">
          <a
            href={mix.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="w-full border border-white/40 bg-black py-3 text-center font-mono text-xs uppercase tracking-[0.2em] text-white transition-all hover:bg-white hover:text-black hover:border-white"
          >
            WATCH ON YOUTUBE ↗
          </a>
          <button
            onClick={handlePlayBrowser}
            className="w-full border border-white/40 bg-black py-3 text-center font-mono text-xs uppercase tracking-[0.2em] text-white transition-all hover:bg-white hover:text-black hover:border-white"
          >
            LISTEN IN BROWSER ▶
          </button>
        </div>
      )}
    </motion.article>
  );
}