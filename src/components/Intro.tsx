"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState, type ReactNode } from "react";

type Phase = "write" | "merge" | "laptop" | "solutions";

// When each phase starts (ms) and when the intro hands over to the site.
const TIMELINE: [Phase, number][] = [
  ["merge", 2000],
  ["laptop", 2700],
  ["solutions", 3500],
];
const FINISH_AT = 5000;

/** Reveals a word left-to-right like a marker writing it, with a little wobble. */
function Scribble({
  children,
  delay,
  duration = 0.45,
  className = "",
  exitTo,
}: {
  children: ReactNode;
  delay: number;
  duration?: number;
  className?: string;
  exitTo?: { y: number; rotate: number; x?: number };
}) {
  return (
    <motion.span
      layout
      className={`inline-block ${className}`}
      initial={{ clipPath: "inset(-20% 100% -20% 0)", rotate: -4 }}
      animate={{ clipPath: "inset(-20% -5% -20% 0)", rotate: 0 }}
      exit={exitTo ? { ...exitTo, opacity: 0, transition: { duration: 0.6, ease: "easeIn" } } : undefined}
      transition={{
        clipPath: { duration, delay, ease: "easeOut" },
        rotate: { duration: duration + 0.3, delay, type: "spring", stiffness: 300, damping: 8 },
        layout: { type: "spring", stiffness: 220, damping: 20 },
      }}
    >
      {children}
    </motion.span>
  );
}

function Sparkle({ className, delay }: { className: string; delay: number }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className={`absolute text-brand ${className}`}
      initial={{ scale: 0, rotate: -90 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ delay, type: "spring", stiffness: 260, damping: 12 }}
      aria-hidden="true"
    >
      <motion.path
        d="M12 1 C13 8 16 11 23 12 C16 13 13 16 12 23 C11 16 8 13 1 12 C8 11 11 8 12 1Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay, duration: 0.5 }}
      />
    </motion.svg>
  );
}

/** A loose hand-drawn doodle in the background corners. */
function Squiggle({ d, className, delay }: { d: string; className: string; delay: number }) {
  return (
    <svg viewBox="0 0 200 200" className={`absolute ${className}`} aria-hidden="true">
      <motion.path
        d={d}
        fill="none"
        stroke="#ff1f1f"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.55 }}
        transition={{ delay, duration: 1.2, ease: "easeInOut" }}
      />
    </svg>
  );
}

function DoodleLaptop() {
  const draw = (delay: number, duration = 0.5) => ({
    initial: { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { delay, duration, ease: "easeInOut" as const },
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 16 }}
      className="relative w-[min(70vw,260px)] [perspective:700px]"
    >
      {/* Lid: flips open from the hinge */}
      <motion.div
        initial={{ rotateX: -95 }}
        animate={{ rotateX: 0 }}
        transition={{ delay: 0.45, type: "spring", stiffness: 140, damping: 11 }}
        style={{ transformOrigin: "50% 100%" }}
        className="relative"
      >
        <svg viewBox="0 0 220 140" className="w-full overflow-visible" aria-hidden="true">
          <defs>
            <radialGradient id="screenGlow" cx="50%" cy="60%" r="70%">
              <stop offset="0" stopColor="#ff1f1f" stopOpacity="0.9" />
              <stop offset="1" stopColor="#ff1f1f" stopOpacity="0.05" />
            </radialGradient>
          </defs>
          <motion.rect
            x="22" y="8" width="176" height="126" rx="10"
            fill="url(#screenGlow)"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.75, 1] }}
            transition={{ delay: 0.8, duration: 0.6 }}
          />
          <motion.path
            d="M24 134 L21 14 Q21 7 29 7 L191 6 Q199 6 199 14 L197 134"
            fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
            {...draw(0.1, 0.6)}
          />
          <motion.text
            x="110" y="84" textAnchor="middle"
            fill="#fff" fontSize="34"
            fontFamily="var(--font-marker), cursive"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, type: "spring", stiffness: 300, damping: 10 }}
            style={{ transformOrigin: "110px 74px" }}
          >
            {"</>"}
          </motion.text>
        </svg>
      </motion.div>
      {/* Base */}
      <svg viewBox="0 0 220 26" className="-mt-1 w-full overflow-visible" aria-hidden="true">
        <motion.path
          d="M4 4 L216 3 Q219 4 214 12 Q210 20 200 21 L20 22 Q9 21 6 13 Q2 5 4 4 Z"
          fill="#141414" stroke="#fff" strokeWidth="4" strokeLinejoin="round"
          {...draw(0, 0.5)}
        />
        <motion.path d="M92 8 Q110 11 128 8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" {...draw(0.35, 0.3)} />
      </svg>
    </motion.div>
  );
}

function Intro({ onFinish }: { onFinish: () => void }) {
  const [phase, setPhase] = useState<Phase>("write");
  const merged = phase !== "write";
  const showLaptop = phase === "laptop" || phase === "solutions";

  useEffect(() => {
    window.scrollTo(0, 0);
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const timers = TIMELINE.map(([p, t]) => setTimeout(() => setPhase(p), t));
    timers.push(setTimeout(onFinish, FINISH_AT));
    return () => {
      timers.forEach(clearTimeout);
      root.style.overflow = prev;
    };
  }, [onFinish]);

  const fall = (x: number, rotate: number) => ({ y: 220, x, rotate });

  return (
    <motion.div
      id="intro"
      role="presentation"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-ink"
      exit={{ y: "-100%", transition: { duration: 0.85, ease: [0.7, 0, 0.2, 1] } }}
    >
      <div className="bg-grid absolute inset-0" />
      <motion.div
        className="absolute left-1/2 top-1/2 h-[420px] w-[720px] max-w-[120vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/20 blur-[110px]"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      <Squiggle className="left-[4%] top-[8%] w-24 sm:w-36" delay={0.3} d="M20 120 C 40 40, 90 40, 80 100 S 140 160, 170 60" />
      <Squiggle className="bottom-[8%] right-[5%] w-24 sm:w-36" delay={0.6} d="M30 40 L 60 90 L 90 40 L 120 90 L 150 40 L 180 90" />
      <Squiggle className="bottom-[12%] left-[8%] w-16 sm:w-24" delay={0.9} d="M100 30 A 60 60 0 1 0 101 30" />
      <Squiggle className="right-[10%] top-[12%] w-16 sm:w-24" delay={1.1} d="M40 100 L 160 100 M 130 70 L 160 100 L 130 130" />

      <div className="relative flex flex-col items-center">
        {/* Names → RoJha */}
        <motion.div
          layout
          transition={{ layout: { type: "spring", stiffness: 220, damping: 20 } }}
          className="font-doodle relative flex items-baseline whitespace-nowrap text-[clamp(2.6rem,10vw,6.5rem)] leading-none"
        >
          <Sparkle className="-left-6 -top-6 size-6 sm:-left-10 sm:size-9" delay={0.9} />
          <Sparkle className="-right-5 -top-8 size-5 sm:-right-8 sm:size-7" delay={1.7} />

          <Scribble delay={0.15} duration={0.3} className="text-white">Ro</Scribble>
          <AnimatePresence mode="popLayout">
            {!merged && (
              <Scribble key="han" delay={0.45} className="text-white" exitTo={fall(-30, -35)}>
                han
              </Scribble>
            )}
          </AnimatePresence>
          <AnimatePresence mode="popLayout">
            {!merged && (
              <Scribble key="plus" delay={0.95} duration={0.2} className="mx-[0.25em] text-[0.6em] text-white/50" exitTo={{ y: -40, rotate: 180 }}>
                +
              </Scribble>
            )}
          </AnimatePresence>
          <Scribble delay={1.15} duration={0.3} className="text-brand">Jha</Scribble>
          <AnimatePresence mode="popLayout">
            {!merged && (
              <Scribble key="lak" delay={1.45} className="text-brand" exitTo={fall(30, 40)}>
                lak
              </Scribble>
            )}
          </AnimatePresence>

          {/* Hand-drawn underline */}
          <svg viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-3 left-0 h-4 w-full overflow-visible" aria-hidden="true">
            <motion.path
              key={merged ? "u2" : "u1"}
              d="M4 12 C 60 2, 120 18, 180 8 S 270 6, 296 12"
              fill="none"
              stroke="#ff1f1f"
              strokeWidth="5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: merged ? 0.35 : 1.6, duration: 0.4 }}
            />
          </svg>
        </motion.div>

        {/* SOLUTIONS, popping out of the laptop screen */}
        <div className="mt-8 flex h-[1.5em] text-[clamp(0.95rem,3.2vw,1.6rem)] font-semibold tracking-[0.45em] text-white">
          {phase === "solutions" &&
            "SOLUTIONS".split("").map((ch, i) => (
              <motion.span
                key={i}
                initial={{ y: 110, opacity: 0, scale: 0.2, rotate: (i % 2 ? 1 : -1) * 40 }}
                animate={{ y: 0, opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: i * 0.06, type: "spring", stiffness: 260, damping: 13 }}
                className="inline-block [text-shadow:0_0_18px_#ff1f1f]"
              >
                {ch}
              </motion.span>
            ))}
        </div>

        <div className="mt-6 flex h-[min(50vw,190px)] items-start justify-center">
          {showLaptop && <DoodleLaptop />}
        </div>
      </div>

      <button
        type="button"
        onClick={onFinish}
        className="font-doodle absolute bottom-6 right-6 rounded-full border border-white/20 px-4 py-1.5 text-sm text-white/60 transition hover:border-brand hover:text-white"
      >
        skip →
      </button>

      {/* Glowing red edge that trails the curtain as it lifts */}
      <div className="absolute inset-x-0 bottom-0 h-1 bg-brand shadow-[0_0_30px_6px_#ff1f1f]" />
    </motion.div>
  );
}

/**
 * Plays the RoJha intro on load, then lifts it away. The page underneath is
 * remounted at hand-over so its own entrance animations play as it's revealed.
 */
export function IntroGate({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  const [done, setDone] = useState(false);
  const finish = useCallback(() => setDone(true), []);
  const showIntro = !done && !reduceMotion;

  return (
    <>
      <noscript>
        <style>{"#intro{display:none}"}</style>
      </noscript>
      <AnimatePresence>{showIntro && <Intro key="intro" onFinish={finish} />}</AnimatePresence>
      <div key={done ? "site" : "behind-intro"}>{children}</div>
    </>
  );
}
