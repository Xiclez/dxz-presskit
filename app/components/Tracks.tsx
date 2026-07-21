"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { SectionHeader } from "./ui/TechDeco";

// Estructura de datos para los Tracks
type Track = {
  id: string;
  title: string;
  label: string;
  type: string; // 'SINGLE', 'EP', 'REMIX'
  date: string;
  coverUrl: string;
  links: {
    spotify?: string;
    apple?: string;
    beatport?: string;
    soundcloud?: string;
    youtube?: string;
  };
};

// Datos simulados. Cambia 'coverUrl' por el nombre de tus imágenes en la carpeta public (ej. '/portada1.jpg')
const TRACKS: Track[] = [
  {
    id: "TRK_001",
    title: "PHOENIX",
    label: "SELF_RELEASED",
    type: "SINGLE",
    date: "2023.08",
    coverUrl: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1784590021/Phoenix_e0xq06.jpg",
    links: {
      spotify: "https://open.spotify.com/artist/4mODBZ8ZCtefCXucDi8Skk",
      apple: "https://music.apple.com/mx/artist/xiklez/1701033668",
      youtube: "https://www.youtube.com/watch?v=a_hrPlZYyaI",
    },
  },
  {
    id: "TRK_002",
    title: "HELLO WORLD!",
    label: "SELF_RELEASED",
    type: "EP",
    date: "2021.03",
    coverUrl: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1784590474/force_download_btsac7.jpg",
    links: {
      spotify: "https://open.spotify.com/album/3BhqHZgDWEgi6q9FGg0g7P?si=VdZIcY9lQo-_Pd6UB2FQeQ",
      apple: "https://music.apple.com/mx/album/hello-world-single/1552552322",
    },
  },
  {
    id: "TRK_003",
    title: "BS SPARROW",
    label: "WAT3RM3LLON Music",
    type: "SINGLE",
    date: "2019.07",
    coverUrl: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1784590661/BS_Sparrow_-_Mr._Tani%E8%B0%B7_-_-artwork_guls5d.jpg",
    links: {
      soundcloud: "https://soundcloud.com/user-221658128/bs-sparrow-mr-tani",
    },
  },
];

export default function Tracks() {
  return (
    <section id="tracks" className="relative px-6 py-28 sm:px-10 lg:px-16">
      <SectionHeader index="02 //" title="Tracks_Database" meta="03 UNITS INDEXED" />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {TRACKS.map((track, i) => (
          <TrackCard key={track.id} track={track} index={i} />
        ))}
      </div>
    </section>
  );
}

function TrackCard({ track, index }: { track: Track; index: number }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleCardClick = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ delay: (index % 3) * 0.08, duration: 0.5 }}
      onClick={handleCardClick}
      className={`group relative flex cursor-pointer flex-col border border-dashed border-white/30 bg-black/50 p-5 backdrop-blur-sm transition-colors duration-200 overflow-hidden ${
        !menuOpen ? 'hover:border-solid hover:bg-white hover:text-black' : ''
      }`}
    >
      {/* Esquinas (Ticks) */}
      <span className={`absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 transition-colors ${!menuOpen ? 'border-white group-hover:border-black' : 'border-white/50'}`} />
      <span className={`absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 transition-colors ${!menuOpen ? 'border-white group-hover:border-black' : 'border-white/50'}`} />

      {/* CAPA DE CONTENIDO (Se desenfoca si el menú está activo) */}
      <div className={`transition-all duration-300 flex flex-col h-full ${menuOpen ? 'blur-md grayscale opacity-20' : 'opacity-100'}`}>
        
        {/* Artwork Image */}
        <div className="relative mb-6 w-full aspect-square border border-white/20 overflow-hidden bg-black/80">
        <img 
            src={track.coverUrl} 
            alt={track.title} 
            className="h-full w-full object-cover transition-all duration-500 sm:opacity-70 sm:grayscale group-hover:opacity-100 group-hover:grayscale-0"
          />
          {/* Badge del tipo de track (EP, SINGLE) */}
          <div className="absolute left-2 top-2 bg-black/90 border border-white/20 px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-white backdrop-blur-sm">
            {track.type}
          </div>
        </div>

        {/* Top Info */}
        <div className="mb-4 flex items-start justify-between">
          <span className={`font-mono text-[10px] tracking-[0.25em] transition-colors ${!menuOpen ? 'text-white/40 group-hover:text-black/50' : 'text-[var(--color-accent)]'}`}>
            {track.id}
          </span>
          <span className={`font-mono text-[10px] tracking-[0.25em] transition-colors ${!menuOpen ? 'text-white/40 group-hover:text-black/50' : 'text-white/40'}`}>
            {track.date}
          </span>
        </div>

        {/* Title Area */}
        <div className="flex-grow">
          <h3 className="font-display text-xl font-bold uppercase leading-tight tracking-tight">
            {track.title}
          </h3>
        </div>

        {/* Label Info */}
        <div className={`mt-4 border-t pt-3 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${!menuOpen ? 'border-white/15 text-white/50 group-hover:border-black/20 group-hover:text-black/60' : 'border-white/15 text-white/50'}`}>
          <span className="flex items-center gap-2">
            <span className={`inline-block h-1.5 w-1.5 border border-current ${!menuOpen ? 'group-hover:bg-black' : ''}`} />
            {track.label}
          </span>
        </div>
      </div>

      {/* OVERLAY: Menú de Links (Aparece al hacer clic) */}
      {menuOpen && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-black/70 p-6 backdrop-blur-md">
          <span className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--color-accent)]">
            SELECT_PLATFORM
          </span>
          
          {track.links.spotify && (
            <PlatformButton url={track.links.spotify} name="SPOTIFY" />
          )}
          {track.links.apple && (
            <PlatformButton url={track.links.apple} name="APPLE MUSIC" />
          )}
          {track.links.beatport && (
            <PlatformButton url={track.links.beatport} name="BEATPORT" />
          )}
          {track.links.soundcloud && (
            <PlatformButton url={track.links.soundcloud} name="SOUNDCLOUD" />
          )}
          
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen(false);
            }}
            className="mt-4 font-mono text-[9px] uppercase tracking-widest text-white/50 hover:text-white transition-colors"
          >
            [ CANCEL ]
          </button>
        </div>
      )}
    </motion.article>
  );
}

// Botón reutilizable para las plataformas
function PlatformButton({ url, name }: { url: string; name: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className="w-full border border-white/40 bg-black py-3 text-center font-mono text-xs uppercase tracking-[0.2em] text-white transition-all hover:bg-white hover:text-black hover:border-white"
    >
      {name} ↗
    </a>
  );
}