"use client";

import { motion } from "motion/react";
import { Phone } from "lucide-react";
import { PHONES, WHATSAPP_URL } from "@/lib/contact";
import { WhatsAppIcon } from "./WhatsAppIcon";

const STACK = ["Next.js", "React", "React Native", "Flutter", "Android", "iOS", "Tailwind", "WordPress", "Node.js", "Firebase"];

export function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-white/10 py-5 [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
      <div className="animate-marquee flex w-max gap-12">
        {[...STACK, ...STACK].map((t, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-lg text-white/40">
            {t} <span className="size-1.5 rounded-full bg-brand" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="glow-border rounded-[2rem] px-6 py-14 text-center sm:px-12"
      >
        <div className="pointer-events-none absolute left-1/2 top-0 -z-[1] h-64 w-[600px] max-w-full -translate-x-1/2 rounded-full bg-brand/20 blur-3xl" />
        <p className="mb-3 text-xs font-medium tracking-[0.35em] text-white/60 uppercase">Call / WhatsApp</p>
        <h2 className="font-display mx-auto max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
          Got an idea — or a broken site? <span className="text-brand">Let&apos;s talk.</span>
        </h2>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {PHONES.map((p) => (
            <motion.a
              key={p.e164}
              href={`tel:${p.e164}`}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-6 py-4 font-display text-2xl font-bold tabular-nums hover:border-brand/50"
            >
              <span className="inline-flex size-9 items-center justify-center rounded-xl bg-brand">
                <Phone className="size-4" />
              </span>
              {p.display}
            </motion.a>
          ))}
        </div>

        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-black"
        >
          <WhatsAppIcon /> Chat on WhatsApp
        </motion.a>
      </motion.div>
    </section>
  );
}
