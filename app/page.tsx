"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";

// Importa todos tus componentes
import SplashScreen from "./components/SplashScreen";
import Hero from "./components/Hero";
import Bio from "./components/Bio";
import Mixes from "./components/Mixes";
import Tracks from "./components/Tracks";
import Validation from "./components/Validation";
import Gallery from "./components/Gallery";
import Booking from "./components/Booking";
import Nav from "./components/Nav";
import BackgroundCanvas from "./components/BackgroundCanvas"; // Si usas el fondo 3D

export default function Home() {
  // Estado para controlar si ya terminó de cargar
  const [isBooting, setIsBooting] = useState(true);

  return (
    <main className="relative min-h-screen bg-black text-white selection:bg-white selection:text-black">
      
      {/* SplashScreen con AnimatePresence para que haga fade-out */}
      <AnimatePresence>
        {isBooting && (
          <SplashScreen key="splash" onComplete={() => setIsBooting(false)} />
        )}
      </AnimatePresence>

      {/* Contenido principal (Oculto hasta que termine el Boot) */}
      {!isBooting && (
        <>
          <BackgroundCanvas /> {/* Fondo dinámico global si lo estás usando */}
          <Nav />
          <Hero />
          <Bio />
          <Mixes />
          <Tracks />
          <Validation />
          <Gallery />
          <Booking />
        </>
      )}
    </main>
  );
}