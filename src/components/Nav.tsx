"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { Phone } from "lucide-react";
import { useState } from "react";
import { CALL_URL } from "@/lib/contact";
import { Logo } from "./Logo";

export function Nav() {
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-white/10 bg-black/60 backdrop-blur-xl" : ""
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#" aria-label="RoJha Solutions home">
          <Logo priority />
        </a>
        <div className="flex items-center gap-8">
          <div className="hidden gap-8 text-sm tracking-[0.2em] text-white/70 uppercase md:flex">
            {["Services", "Contact"].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="group relative py-1 hover:text-white">
                {l}
                <span className="absolute -bottom-0.5 left-0 h-0.5 w-0 bg-brand transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>
          <a
            href={CALL_URL}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-brand hover:text-white"
          >
            <Phone className="size-4" /> <span className="hidden sm:inline">Call us</span>
          </a>
        </div>
      </nav>
      <motion.div style={{ scaleX: scrollYProgress }} className="h-px origin-left bg-brand" />
    </motion.header>
  );
}
