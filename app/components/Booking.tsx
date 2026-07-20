"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader, Barcode } from "./ui/TechDeco";

type Field = { key: string; label: string; placeholder: string; type?: string };

const FIELDS: Field[] = [
  { key: "name", label: "OPERATOR", placeholder: "your name / agency" },
  { key: "email", label: "COMMS", placeholder: "name@domain.com", type: "email" },
  { key: "date", label: "TARGET_DATE", placeholder: "2026-09-14 / TBC" },
  { key: "message", label: "PAYLOAD", placeholder: "venue, budget, capacity, set-length ..." },
];

export default function Booking() {
  const [data, setData] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo-only: no backend wired. Confirm the "transmission" locally.
    setSent(true);
  };

  return (
    <section id="booking" className="relative px-6 py-28 sm:px-10 lg:px-16">
      <SectionHeader index="04 //" title="Booking_Uplink" meta="ENCRYPTED CHANNEL" />

      <div className="mx-auto max-w-3xl">
        <div className="scanlines relative border border-white/25 bg-black/70 backdrop-blur-sm box-glow">
          {/* terminal chrome */}
          <div className="flex items-center justify-between border-b border-white/15 bg-white/5 px-4 py-2.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
              dxz@booking:~$
            </span>
            <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[--color-accent]" />
              CONNECTED
            </span>
          </div>

          {sent ? (
            <div className="p-6 font-mono text-sm leading-relaxed sm:p-8">
              <p className="text-white/70">$ ./send --to dxz --secure</p>
              <p className="mt-2 text-[--color-accent]">
                &gt; encrypting payload ....... [OK]
              </p>
              <p className="text-white/80">&gt; uplink established ....... [OK]</p>
              <p className="mt-3 text-white">
                TRANSMISSION RECEIVED. Operator{" "}
                <span className="text-[--color-accent]">
                  {data.name || "UNKNOWN"}
                </span>{" "}
                — expect a response within 48h.
                <span className="caret ml-1 inline-block h-4 w-2 translate-y-0.5 bg-white" />
              </p>
              <button
                onClick={() => {
                  setSent(false);
                  setData({});
                }}
                className="mt-6 border border-white/40 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/70 transition-colors hover:bg-white hover:text-black"
              >
                &lt; new_transmission
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 font-mono text-sm sm:p-8">
              {FIELDS.map((f, i) => (
                <div key={f.key} className="mb-6 last:mb-0">
                  <label
                    htmlFor={f.key}
                    className="mb-2 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/40"
                  >
                    <span className="text-[--color-accent]">{`0${i + 1}`}</span>
                    {f.label}
                  </label>
                  <div className="flex items-center gap-2 border-b border-white/20 pb-2 focus-within:border-white">
                    <span className="text-[--color-accent]">&gt;</span>
                    {f.key === "message" ? (
                      <textarea
                        id={f.key}
                        rows={3}
                        required
                        placeholder={f.placeholder}
                        value={data[f.key] ?? ""}
                        onChange={(e) =>
                          setData((d) => ({ ...d, [f.key]: e.target.value }))
                        }
                        className="w-full resize-none bg-transparent text-white placeholder-white/25 outline-none"
                      />
                    ) : (
                      <input
                        id={f.key}
                        type={f.type ?? "text"}
                        required
                        placeholder={f.placeholder}
                        value={data[f.key] ?? ""}
                        onChange={(e) =>
                          setData((d) => ({ ...d, [f.key]: e.target.value }))
                        }
                        className="w-full bg-transparent text-white placeholder-white/25 outline-none"
                      />
                    )}
                  </div>
                </div>
              ))}

              <button
                type="submit"
                className="group mt-4 flex w-full items-center justify-center gap-3 border border-white bg-transparent py-4 font-mono text-xs uppercase tracking-[0.3em] text-white transition-colors duration-300 hover:bg-white hover:text-black"
              >
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[--color-accent] group-hover:bg-black" />
                EXECUTE // SEND_REQUEST
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>
            </form>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-white/40"
        >
          <span>DIRECT: bookings@daxiklez.com</span>
          <span>MGMT: NULL_SECTOR AGENCY</span>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  const socials = ["SOUNDCLOUD", "RESIDENT_ADVISOR", "INSTAGRAM", "BANDCAMP"];
  return (
    <footer className="relative border-t border-white/15 px-6 py-10 sm:px-10 lg:px-16">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-2xl font-bold uppercase tracking-tight text-glow">
            DAXIKLEZ
          </p>
          <p className="mt-2 max-w-xs font-mono text-[10px] uppercase leading-relaxed tracking-[0.25em] text-white/40">
            Press kit v4.2.6 — all assets © DAXIKLEZ {new Date().getFullYear()}. No
            data retained. End of transmission.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {socials.map((s) => (
            <a
              key={s}
              href="#"
              className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/50 transition-colors hover:text-white hover:text-glow"
            >
              {s}
            </a>
          ))}
        </div>

        <Barcode seed="DXZ-EOF-2026" height={26} className="opacity-70" />
      </div>
    </footer>
  );
}
