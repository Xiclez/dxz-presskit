"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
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
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    try {
      await emailjs.send(
        "service_dr8f0sf", 
        "template_47d7b3z", 
        {
          name: data.name,
          email: data.email,
          date: data.date,
          message: data.message,
        },
        "17W-MUxP57Ev7R4b1"   
      );
      setSent(true);
    } catch (error) {
      console.error("Error en la transmisión:", error);
      alert("SYS_ERROR: Uplink failed. Please try again.");
    } finally {
      setIsSending(false);
    }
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
                disabled={isSending}
                className="group mt-4 flex w-full items-center justify-center gap-3 border border-white bg-transparent py-4 font-mono text-xs uppercase tracking-[0.3em] text-white transition-colors duration-300 hover:bg-white hover:text-black disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className={`pulse-dot h-1.5 w-1.5 rounded-full bg-[--color-accent] ${isSending ? 'animate-ping' : 'group-hover:bg-black'}`} />
                {isSending ? "EXECUTING // PLEASE_WAIT..." : "EXECUTE // SEND_REQUEST"}
                {!isSending && (
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                )}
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