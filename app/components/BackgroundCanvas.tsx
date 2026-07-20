"use client";

import dynamic from "next/dynamic";

/* WebGL must not be server-rendered. Per Next.js 16, `ssr: false` dynamic
   imports are only allowed inside a Client Component — this file is that
   boundary, keeping the R3F bundle out of the initial server payload. */
const TechScene = dynamic(() => import("./three/TechScene"), {
  ssr: false,
  loading: () => <div className="fixed inset-0 -z-10 bg-black" aria-hidden="true" />,
});

export default function BackgroundCanvas() {
  return <TechScene />;
}
