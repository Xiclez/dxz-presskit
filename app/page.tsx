import BackgroundCanvas from "./components/BackgroundCanvas";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Bio from "./components/Bio";
import Mixes from "./components/Mixes";
import Gallery from "./components/Gallery";
import Booking, { Footer } from "./components/Booking";

/*
 * Layered architecture:
 *   - <BackgroundCanvas/> mounts a FIXED, full-viewport R3F scene behind
 *     everything (client-only via ssr:false dynamic import).
 *   - <main> holds the HUD content that scrolls OVER the canvas. It's
 *     transparent so the WebGL terrain shows through between sections.
 *
 * page.tsx stays a Server Component; only the interactive leaves opt into
 * "use client", keeping the initial payload lean.
 */
export default function Home() {
  return (
    <>
      <BackgroundCanvas />
      <Nav />

      <main className="relative z-10">
        <Hero />
        <Bio />
        <Mixes />
        <Gallery />
        <Booking />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </>
  );
}
