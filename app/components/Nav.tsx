"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#bio", label: "BIO" },
  { href: "#mixes", label: "MIXES" },
  { href: "#press", label: "PRESS" },
  { href: "#booking", label: "BOOK" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-4 transition-colors duration-300 sm:px-10 lg:px-16 ${
        scrolled
          ? "border-b border-white/15 bg-black/70 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <a
        href="#top"
        className="flex items-center opacity-90 transition-opacity hover:opacity-100 drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]"
      >
        <img 
          // Usando la misma URL del logo que pusiste en el SplashScreen
          src="https://res.cloudinary.com/dn4m0kr7j/image/upload/v1784594922/DXZ_j03wyn.png" 
          alt="DXZ Logo" 
          className="h-6 w-auto sm:h-7" // h-6 controla la altura (24px). Cámbialo a h-8 si lo quieres más grande.
        />
      </a>

      <div className="flex items-center gap-5 font-mono text-[10px] uppercase tracking-[0.3em] text-white/60 sm:gap-8">
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="transition-colors hover:text-white hover:text-glow"
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}