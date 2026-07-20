import type { ReactNode } from "react";

/* ------------------------------------------------------------------ */
/*  TechFrame — box with hard corner brackets + optional crosshairs.   */
/* ------------------------------------------------------------------ */
export function TechFrame({
  children,
  className = "",
  crosshairs = false,
}: {
  children: ReactNode;
  className?: string;
  crosshairs?: boolean;
}) {
  return (
    <div className={`relative ${className}`}>
      {/* corner brackets */}
      <Corner className="left-0 top-0 border-l border-t" />
      <Corner className="right-0 top-0 border-r border-t" />
      <Corner className="bottom-0 left-0 border-b border-l" />
      <Corner className="bottom-0 right-0 border-b border-r" />
      {crosshairs && (
        <>
          <Crosshair className="left-1/2 top-0 -translate-x-1/2 -translate-y-1/2" />
          <Crosshair className="left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2" />
          <Crosshair className="left-0 top-1/2 -translate-x-1/2 -translate-y-1/2" />
          <Crosshair className="right-0 top-1/2 translate-x-1/2 -translate-y-1/2" />
        </>
      )}
      {children}
    </div>
  );
}

function Corner({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute z-10 h-3.5 w-3.5 border-white ${className}`}
    />
  );
}

export function Crosshair({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute z-10 grid h-2.5 w-2.5 place-items-center ${className}`}
    >
      <span className="absolute h-full w-px bg-white/60" />
      <span className="absolute h-px w-full bg-white/60" />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Bracketed label — [ LABEL ]                                        */
/* ------------------------------------------------------------------ */
export function Bracket({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`font-mono text-xs tracking-[0.3em] text-white/60 ${className}`}>
      <span className="text-white/30">[</span>
      <span className="px-2">{children}</span>
      <span className="text-white/30">]</span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Barcode — deterministic bars (no hydration mismatch).              */
/* ------------------------------------------------------------------ */
export function Barcode({
  seed = "DXZ",
  className = "",
  height = 34,
}: {
  seed?: string;
  className?: string;
  height?: number;
}) {
  // Deterministic widths derived from the seed string.
  const bars: number[] = [];
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  for (let i = 0; i < 42; i++) {
    h = Math.imul(h ^ (h >>> 15), 2246822519);
    bars.push((h >>> 0) % 4 === 0 ? 3 : ((h >>> 3) % 2) + 1);
  }

  return (
    <div
      className={`flex items-end gap-[2px] ${className}`}
      style={{ height }}
      aria-hidden
    >
      {bars.map((w, i) => (
        <span
          key={i}
          className="bg-white"
          style={{ width: w, height: i % 5 === 0 ? "100%" : "80%" }}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  SectionHeader — HUD-style section title with index + rule.         */
/* ------------------------------------------------------------------ */
export function SectionHeader({
  index,
  title,
  meta,
}: {
  index: string;
  title: string;
  meta?: string;
}) {
  return (
    <div className="mb-10 flex items-end justify-between gap-4 border-b border-white/15 pb-4">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-xs text-[--color-accent]">{index}</span>
        <h2 className="font-display text-3xl font-bold uppercase tracking-tight sm:text-4xl">
          {title}
        </h2>
      </div>
      {meta && (
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-white/40 sm:block">
          {meta}
        </span>
      )}
    </div>
  );
}
