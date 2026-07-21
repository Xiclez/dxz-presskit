"use client";

import { motion } from "framer-motion";
import { SectionHeader, Crosshair } from "./ui/TechDeco";

type Shot = {
  id: string;
  credit: string;
  tag: string;
  imgSrc: string; 
};

// Se eliminó la propiedad 'span' porque en este nuevo sistema de columnas Masonry, 
// las fotos toman su tamaño natural automáticamente y se apilan hacia abajo.
const SHOTS: Shot[] = [
  { id: "IMG_01", credit: "© DXZ", tag: "LIVE / CHIH", imgSrc: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773163355/IMG_4996_har3tr.jpg" },
  { id: "IMG_02", credit: "© DXZ", tag: "PORTRAIT", imgSrc: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1776119524/Daxiklez_Cuervo_ect4jg.jpg" },
  { id: "IMG_03", credit: "© DXZ", tag: "ZULU", imgSrc: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773103179/WhatsApp_Image_2026-03-09_at_6.35.34_PM_vxubbc.jpg" },
  { id: "IMG_04", credit: "© DXZ", tag: "PRIVATE PARTY", imgSrc: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773163283/IMG_3598_hq3vlm.jpg" },
  { id: "IMG_05", credit: "© DXZ", tag: "AFTER X", imgSrc: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1784593261/27_de_junio_daxiklez_.Detr%C3%A1s_de_cada_gran_atm%C3%B3sfera_hay_un_gran_esfuerzo._%EF%B8%8F_aparte_de_ser_agsam8.jpg" },
  { id: "IMG_06", credit: "© DXZ", tag: "STILL", imgSrc: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1772643395/TheBigsSesh1_12_m16zsk.jpg" },
];

export default function Gallery() {
  return (
    <section id="press" className="relative px-6 py-28 sm:px-10 lg:px-16">
      <SectionHeader index="05 //" title="Press_Gallery" meta="ASSETS · HI-RES ON REQUEST" />

      {/* Cambiamos CSS Grid por CSS Columns (Masonry Layout) */}
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {SHOTS.map((shot, i) => (
          <motion.figure
            key={shot.id}
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{ delay: (i % 3) * 0.1, duration: 0.5 }}
            // Agregamos break-inside-avoid para que las fotos no se partan entre columnas
            // inline-block y mb-4 manejan el espaciado vertical
            className="group relative mb-4 inline-block w-full overflow-hidden border border-white/15 bg-black break-inside-avoid"
          >
            {/* 3. La imagen ahora es h-auto y no es absoluta, lo que permite dictar el tamaño del contenedor */}
            <img
              src={shot.imgSrc}
              alt={shot.tag}
              className="block w-full h-auto transition-all duration-500 group-hover:scale-105 sm:opacity-60 sm:grayscale group-hover:opacity-100 group-hover:grayscale-0"
            />
            
            {/* Las scanlines ahora van por encima de la foto */}
            <div className="scanlines absolute inset-0 pointer-events-none" />

            {/* tech corners */}
            <span className="absolute left-2 top-2 h-4 w-4 border-l border-t border-white/70 pointer-events-none" />
            <span className="absolute right-2 top-2 h-4 w-4 border-r border-t border-white/70 pointer-events-none" />
            <span className="absolute bottom-2 left-2 h-4 w-4 border-b border-l border-white/70 pointer-events-none" />
            <span className="absolute bottom-2 right-2 h-4 w-4 border-b border-r border-white/70 pointer-events-none" />
            <Crosshair className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none" />

            {/* labels */}
            <figcaption className="absolute inset-x-3 bottom-3 flex items-end justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-white/90 drop-shadow-md pointer-events-none">
              <span>{shot.id}</span>
              <span className="text-white/70">{shot.credit}</span>
            </figcaption>
            <span className="absolute left-3 top-4 font-mono text-[10px] uppercase tracking-[0.25em] text-white/80 drop-shadow-md pointer-events-none">
              {shot.tag}
            </span>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}