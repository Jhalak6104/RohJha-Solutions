"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowRight, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { CALL_URL, WHATSAPP_URL } from "@/lib/contact";
import { WhatsAppIcon } from "./WhatsAppIcon";

const WORDS = ["Websites", "Android Apps", "iOS Apps", "Broken Sites"];
const ease = [0.22, 1, 0.36, 1] as const;

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2200);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-grid h-[1.15em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={WORDS[i]}
          initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.6, ease }}
          className="text-glow col-start-1 row-start-1 whitespace-nowrap text-brand"
        >
          {WORDS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Glowing red arcs, echoing the brand flyer, that draw themselves in. */
function Arcs() {
  const paths = [
    "M-50 620 C 300 520, 700 120, 1500 60",
    "M-50 700 C 400 600, 800 260, 1500 220",
    "M-50 780 C 500 700, 900 420, 1500 400",
  ];
  return (
    <svg
      viewBox="0 0 1440 800"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="arc" x1="0" x2="1">
          <stop offset="0" stopColor="#ff1f1f" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ff1f1f" />
          <stop offset="1" stopColor="#ff6a6a" stopOpacity="0.2" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {paths.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke="url(#arc)"
          strokeWidth={i === 0 ? 2.5 : 1.25}
          filter="url(#glow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: i === 0 ? 1 : 0.45 }}
          transition={{ duration: 2.2, delay: 0.3 + i * 0.25, ease }}
        />
      ))}
    </svg>
  );
}

/** A floating laptop + phone mock that tilts with the cursor. */
function Devices() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 18 });

  return (
    <motion.div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1, delay: 0.4, ease }}
      className="relative mx-auto w-full max-w-lg [perspective:1200px]"
    >
      <motion.div style={{ rotateX: rx, rotateY: ry }} className="relative [transform-style:preserve-3d]">
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
          {/* Laptop */}
          <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-zinc-800 to-zinc-900 p-2 shadow-[0_30px_120px_-20px_rgba(255,31,31,0.45)]">
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-[#0a0a0a]">
              <div className="flex items-center gap-1.5 border-b border-white/5 px-3 py-2">
                <span className="size-2 rounded-full bg-brand" />
                <span className="size-2 rounded-full bg-white/20" />
                <span className="size-2 rounded-full bg-white/20" />
                <span className="ml-3 h-2 w-24 rounded-full bg-white/10" />
              </div>
              <div className="p-5">
                <div className="h-3 w-2/3 rounded-full bg-white/80" />
                <div className="mt-2 h-3 w-1/2 rounded-full bg-brand" />
                <div className="mt-4 h-2 w-3/4 rounded-full bg-white/15" />
                <div className="mt-1.5 h-2 w-2/3 rounded-full bg-white/15" />
                <motion.div
                  className="mt-5 h-6 w-24 rounded-md bg-brand"
                  animate={{ boxShadow: ["0 0 0px #ff1f1f", "0 0 24px #ff1f1f", "0 0 0px #ff1f1f"] }}
                  transition={{ duration: 2.4, repeat: Infinity }}
                />
              </div>
              <div className="absolute -bottom-16 -right-10 size-56 rounded-full bg-brand/40 blur-3xl" />
            </div>
          </div>
          <div className="mx-auto h-3 w-[110%] -translate-x-[4.5%] rounded-b-2xl bg-gradient-to-b from-zinc-700 to-zinc-900" />
        </motion.div>

        {/* Phone */}
        <motion.div
          style={{ translateZ: 60 }}
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          className="absolute -bottom-8 -left-4 w-28 rounded-[1.4rem] border border-white/15 bg-zinc-900 p-1.5 shadow-2xl sm:-left-10 sm:w-32"
        >
          <div className="aspect-[9/19] overflow-hidden rounded-[1.1rem] bg-[#0a0a0a] p-3">
            <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-white/15" />
            <div className="h-16 rounded-lg bg-gradient-to-br from-brand to-brand-dark" />
            <div className="mt-2 h-1.5 w-3/4 rounded-full bg-white/30" />
            <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-white/15" />
            <div className="mt-3 grid grid-cols-2 gap-1.5">
              {[0, 1, 2, 3].map((k) => (
                <div key={k} className="aspect-square rounded-md bg-white/10" />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Fix badge */}
        <motion.div
          style={{ translateZ: 90 }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.4, type: "spring", stiffness: 200, damping: 14 }}
          className="absolute -right-2 -top-5 rounded-full border border-brand/40 bg-black/70 px-3 py-1.5 text-xs font-medium backdrop-blur sm:-right-6"
        >
          <span className="mr-1.5 inline-block size-2 animate-pulse rounded-full bg-green-500" />
          Site fixed ✓
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-24 sm:pt-40">
      <div className="bg-grid absolute inset-0 -z-10" />
      <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-brand/15 blur-[120px]" />
      <Arcs />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-[0.25em] text-white/70 uppercase"
          >
            <span className="size-1.5 rounded-full bg-brand" /> On-demand digital studio
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="font-display text-5xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
          >
            We build &amp; fix
            <br />
            <RotatingWord />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease }}
            className="mt-6 max-w-md text-lg text-white/60"
          >
            Modern websites and Android &amp; iOS apps made to order. Site broken? We&apos;ll have it
            back up — fast.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold text-white shadow-[0_0_40px_-8px_#ff1f1f]"
            >
              <WhatsAppIcon /> Start a project
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </motion.a>
            <motion.a
              href={CALL_URL}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 font-semibold backdrop-blur hover:bg-white/10"
            >
              <Phone className="size-4" /> Call now
            </motion.a>
          </motion.div>
        </div>

        <Devices />
      </div>
    </section>
  );
}
