import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Clean, techy sans-serif for headings / display.
const displaySans = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

// Monospace for paragraphs, metadata, and HUD readouts.
const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DXZ // PRESS KIT",
  description:
    "Official press kit for Daxiklez — Melodic techno / Gabber. Bookings, mixes, bio, and press assets.",
  
  // Open Graph: Usado por Facebook, WhatsApp, LinkedIn, Discord, etc.
  openGraph: {
    title: "DXZ // PRESS KIT",
    description: "Official press kit for Daxiklez — Melodic techno / Gabber. Bookings, mixes, bio, and press assets.",
    url: "https://daxiklez.com", 
    siteName: "Daxiklez Official",
    images: [
      {
        url: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1784593261/27_de_junio_daxiklez_.Detr%C3%A1s_de_cada_gran_atm%C3%B3sfera_hay_un_gran_esfuerzo._%EF%B8%8F_aparte_de_ser_agsam8.jpg", 
        width: 1200,
        height: 630,
        alt: "Daxiklez Live Show",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  // Twitter Cards: Usado específicamente por X (Twitter)
  twitter: {
    card: "summary_large_image",
    title: "DXZ // PRESS KIT",
    description: "Official press kit for Daxiklez — Melodic techno / Gabber.",
    images: ["https://res.cloudinary.com/dn4m0kr7j/image/upload/v1784593261/27_de_junio_daxiklez_.Detr%C3%A1s_de_cada_gran_atm%C3%B3sfera_hay_un_gran_esfuerzo._%EF%B8%8F_aparte_de_ser_agsam8.jpg"], 
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${displaySans.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-black text-white font-mono selection:bg-white selection:text-black">
        {children}
      </body>
    </html>
  );
}
