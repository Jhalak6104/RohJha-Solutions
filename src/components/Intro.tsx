"use client";

import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import { useCallback, useEffect, useState, type ReactNode } from "react";

type Phase = "fly" | "impact" | "merge" | "laptop" | "solutions";

// Timing. Names reach the middle at FLY_DELAY + FLY_TIME seconds.
const FLY_DELAY = 0.3;
const FLY_TIME = 0.75;
const IMPACT_AT = (FLY_DELAY + FLY_TIME) * 1000;
const TIMELINE: [Phase, number][] = [
  ["impact", IMPACT_AT],
  ["merge", IMPACT_AT + 650],
  ["laptop", IMPACT_AT + 1500],
  ["solutions", IMPACT_AT + 2300],
];
const FINISH_AT = IMPACT_AT + 3800;

const GLYPHS = "01<>/{}#$%&*+=?ABCDEFGHJKLMNPQRSTUVWXYZ";

/** Text that decodes from random glyphs into the real word by `settleMs`. */
function Scramble({ text, settleMs }: { text: string; settleMs: number }) {
  const [out, setOut] = useState(text);
  useEffect(() => {
    const start = performance.now();
    const id = setInterval(() => {
      const t = performance.now() - start;
      if (t >= settleMs) {
        setOut(text);
        clearInterval(id);
        return;
      }
      // Letters lock in left-to-right over the last 40% of the run.
      const locked = Math.floor(Math.max(0, (t - settleMs * 0.6) / (settleMs * 0.4)) * text.length);
      setOut(
        text
          .split("")
          .map((c, i) => (i < locked ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
          .join(""),
      );
    }, 45);
    return () => clearInterval(id);
  }, [text, settleMs]);
  return <>{out}</>;
}

const shatter: Variants = {
  fall: { transition: { staggerChildren: 0.06 } },
};
const shard: Variants = {
  fall: (i: number) => ({
    y: "110vh",
    x: (i % 2 ? 1 : -1) * (20 + i * 14),
    rotate: (i % 2 ? 1 : -1) * (90 + i * 50),
    opacity: [1, 1, 0],
    transition: { duration: 1.1, ease: [0.55, 0, 1, 0.45] },
  }),
};

/** Letters that break apart and drop with gravity when removed. */
function Falling({ text, className }: { text: string; className: string }) {
  return (
    <motion.span variants={shatter} exit="fall" className={`inline-flex ${className}`}>
      {text.split("").map((c, i) => (
        <motion.span key={i} custom={i} variants={shard} className="inline-block">
          {c}
        </motion.span>
      ))}
    </motion.span>
  );
}

/** Flash, shockwave and sparks at the point where the names collide. */
function ImpactFX() {
  return (
    <span className="pointer-events-none relative size-0 self-center" aria-hidden="true">
      <motion.span
        className="absolute -left-2 -top-2 size-4 rounded-full border-2 border-brand"
        initial={{ scale: 0, opacity: 1 }}
        animate={{ scale: 40, opacity: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />
      <motion.span
        className="absolute -left-2 -top-2 size-4 rounded-full border border-white"
        initial={{ scale: 0, opacity: 0.8 }}
        animate={{ scale: 22, opacity: 0 }}
        transition={{ duration: 0.7, delay: 0.08, ease: "easeOut" }}
      />
      <motion.span
        className="absolute -left-10 -top-24 h-48 w-20 rounded-full bg-white blur-xl"
        initial={{ opacity: 0.9, scaleY: 1.4 }}
        animate={{ opacity: 0, scaleY: 0.2 }}
        transition={{ duration: 0.45 }}
      />
      {Array.from({ length: 18 }, (_, i) => {
        const angle = (i / 18) * 360 + (i % 3) * 7;
        const dist = 90 + ((i * 37) % 120);
        return (
          <span key={i} className="absolute left-0 top-0" style={{ transform: `rotate(${angle}deg)` }}>
            <motion.span
              className={`absolute -top-px left-0 block h-0.5 w-6 origin-left rounded-full ${i % 3 ? "bg-brand" : "bg-white"}`}
              initial={{ x: 0, scaleX: 1.6, opacity: 1 }}
              animate={{ x: dist, scaleX: 0, opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.2, 0.8, 0.3, 1] }}
            />
          </span>
        );
      })}
    </span>
  );
}

const STATUS: Record<Phase, string> = {
  fly: "> establishing link_",
  impact: "> collision detected!",
  merge: "> merging modules: ro + jha",
  laptop: "> compiling build…",
  solutions: "> deploy complete ✓",
};

function Hud({ phase }: { phase: Phase }) {
  const corner = "absolute size-6 border-brand/70";
  return (
    <div className="pointer-events-none absolute inset-4 font-mono text-[10px] tracking-widest text-white/45 uppercase sm:inset-8 sm:text-xs">
      <span className={`${corner} left-0 top-0 border-l-2 border-t-2`} />
      <span className={`${corner} right-0 top-0 border-r-2 border-t-2`} />
      <span className={`${corner} bottom-0 left-0 border-b-2 border-l-2`} />
      <span className={`${corner} bottom-0 right-0 border-b-2 border-r-2`} />

      <div className="absolute left-8 top-1 sm:left-10">rojha.solutions // boot</div>
      <div className="absolute right-8 top-1 flex items-center gap-2 sm:right-10">
        <span className="blink size-1.5 rounded-full bg-brand" /> live
      </div>

      <div className="absolute bottom-1 left-8 right-8 sm:left-10 sm:right-auto sm:w-80">
        <motion.p
          key={phase}
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          className={`mb-2 normal-case ${phase === "impact" ? "text-brand" : "text-white/70"}`}
        >
          {STATUS[phase]}
        </motion.p>
        <div className="h-0.5 w-full overflow-hidden bg-white/10">
          <motion.div
            className="h-full origin-left bg-brand shadow-[0_0_10px_#ff1f1f]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: FINISH_AT / 1000, ease: "linear" }}
          />
        </div>
      </div>
    </div>
  );
}

function NeonLaptop() {
  const draw = (delay: number, duration = 0.5) => ({
    initial: { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { delay, duration, ease: "easeInOut" as const },
  });
  const lines = [
    { y: 46, w: 70, c: "#ff1f1f" },
    { y: 60, w: 110, c: "#ffffff" },
    { y: 74, w: 90, c: "#ffffff" },
    { y: 88, w: 60, c: "#ff1f1f" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.85 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 16 }}
      className="relative w-[min(66vw,250px)] drop-shadow-[0_0_14px_rgba(255,31,31,0.55)] [perspective:700px]"
    >
      {/* Lid flips open from the hinge */}
      <motion.div
        initial={{ rotateX: -95 }}
        animate={{ rotateX: 0 }}
        transition={{ delay: 0.4, type: "spring", stiffness: 140, damping: 12 }}
        style={{ transformOrigin: "50% 100%" }}
      >
        <svg viewBox="0 0 220 140" className="w-full overflow-visible" aria-hidden="true">
          <motion.rect
            x="22"
            y="8"
            width="176"
            height="126"
            rx="8"
            fill="#120304"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          />
          <motion.path
            d="M22 134 V16 Q22 8 30 8 H190 Q198 8 198 16 V134"
            fill="none"
            stroke="#ff1f1f"
            strokeWidth="3"
            strokeLinejoin="round"
            {...draw(0.05, 0.6)}
          />
          <text x="34" y="28" fill="#ff1f1f" fontSize="9" fontFamily="var(--font-jbmono), monospace">
            rojha.sh
          </text>
          {lines.map((l, i) => (
            <motion.rect
              key={l.y}
              x="34"
              y={l.y}
              height="5"
              rx="2.5"
              fill={l.c}
              opacity={l.c === "#ffffff" ? 0.7 : 1}
              initial={{ width: 0 }}
              animate={{ width: l.w }}
              transition={{ delay: 0.75 + i * 0.12, duration: 0.3 }}
            />
          ))}
          <motion.rect
            x="34"
            y="102"
            width="7"
            height="12"
            fill="#fff"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity, times: [0, 0.5, 1], ease: "linear" }}
          />
        </svg>
      </motion.div>
      {/* Base */}
      <svg viewBox="0 0 220 22" className="-mt-px w-full overflow-visible" aria-hidden="true">
        <motion.path
          d="M2 3 H218 L208 18 Q206 20 202 20 H18 Q14 20 12 18 Z"
          fill="#0d0d0d"
          stroke="#ff1f1f"
          strokeWidth="3"
          strokeLinejoin="round"
          {...draw(0, 0.5)}
        />
        <motion.path d="M94 6 H126" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" {...draw(0.35, 0.25)} />
      </svg>
    </motion.div>
  );
}

/** Fly in fast from one side, hit, recoil a touch, settle. dir 1 = from the left. */
function flyIn(dir: 1 | -1) {
  const total = FLY_TIME + 0.35;
  return {
    initial: { x: `${-dir * 70}vw`, skewX: dir * -18, filter: "blur(10px)" },
    animate: {
      x: [`${-dir * 70}vw`, "0vw", `${-dir * 1.5}vw`, "0vw"],
      skewX: [dir * -18, dir * -18, dir * 6, 0],
      filter: ["blur(10px)", "blur(2px)", "blur(0px)", "blur(0px)"],
    },
    transition: {
      duration: total,
      delay: FLY_DELAY,
      times: [0, FLY_TIME / total, 0.85, 1],
      ease: [[0.6, 0, 1, 0.6] as const, "easeOut" as const, "easeInOut" as const],
      ...layoutSpring,
    },
  };
}

const layoutSpring = { layout: { type: "spring" as const, stiffness: 260, damping: 22 } };

function Intro({ onFinish }: { onFinish: () => void }) {
  const [phase, setPhase] = useState<Phase>("fly");
  const impact = phase === "impact";
  const merged = phase !== "fly" && !impact;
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

  return (
    <motion.div
      id="intro"
      role="presentation"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-ink"
      initial={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.8, ease: [0.7, 0, 0.2, 1] } }}
    >
      <div className="bg-grid absolute inset-0" />
      <div className="scanlines pointer-events-none absolute inset-0" />
      <motion.div
        className="absolute left-1/2 top-1/2 h-[380px] w-[720px] max-w-[120vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/20 blur-[110px]"
        animate={{ opacity: impact ? 1 : 0.6, scale: impact ? 1.3 : 1 }}
        transition={{ duration: 0.4 }}
      />
      {/* Full-screen impact flash */}
      <AnimatePresence>
        {impact && (
          <motion.div
            className="pointer-events-none absolute inset-0 bg-brand mix-blend-screen"
            initial={{ opacity: 0.45 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
        )}
      </AnimatePresence>

      <Hud phase={phase} />

      {/* Screen shake on impact */}
      <motion.div
        animate={impact ? { x: [0, -14, 12, -8, 6, -3, 0], y: [0, 6, -8, 5, -3, 2, 0] } : { x: 0, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative flex flex-col items-center"
      >
        {/* "RohanJhalak" must fit the width, so the merged "RoJha" grows more on phones. */}
        <div
          className={`transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
            merged ? "scale-[1.7] sm:scale-125" : ""
          }`}
        >
          <motion.div
            layout
            transition={layoutSpring}
            className={`font-tech relative flex items-baseline whitespace-nowrap text-[clamp(1.9rem,8vw,6rem)] leading-none font-black tracking-tight ${impact ? "glitch" : ""}`}
          >
            {/* ROHAN, from the left */}
            <motion.div layout className="flex" {...flyIn(1)}>
              <motion.span layout transition={layoutSpring} className="text-white">
                <Scramble text="Ro" settleMs={IMPACT_AT} />
              </motion.span>
              <AnimatePresence mode="popLayout">
                {!merged && <Falling key="han" text="han" className="text-white" />}
              </AnimatePresence>
            </motion.div>

            <AnimatePresence>{impact && <ImpactFX key="fx" />}</AnimatePresence>

            {/* JHALAK, from the right */}
            <motion.div layout className="flex" {...flyIn(-1)}>
              <motion.span
                layout
                transition={layoutSpring}
                className="text-brand [text-shadow:0_0_30px_rgba(255,31,31,0.6)]"
              >
                <Scramble text="Jha" settleMs={IMPACT_AT} />
              </motion.span>
              <AnimatePresence mode="popLayout">
                {!merged && <Falling key="lak" text="lak" className="text-brand" />}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>

        {/* SOLUTIONS, popping out of the laptop */}
        <div className="mt-10 flex h-[1.5em] font-mono text-[clamp(0.9rem,3vw,1.4rem)] font-bold tracking-[0.5em] text-white">
          {phase === "solutions" &&
            "SOLUTIONS".split("").map((ch, i) => (
              <motion.span
                key={i}
                initial={{ y: 110, opacity: 0, scale: 0.2 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05, type: "spring", stiffness: 280, damping: 15 }}
                className="inline-block [text-shadow:0_0_16px_#ff1f1f]"
              >
                {ch}
              </motion.span>
            ))}
        </div>

        <div className="mt-6 flex h-[min(48vw,180px)] items-start justify-center">
          {showLaptop && <NeonLaptop />}
        </div>
      </motion.div>

      <button
        type="button"
        onClick={onFinish}
        className="absolute bottom-16 right-6 rounded border border-white/20 bg-black/40 px-3 py-1.5 font-mono text-xs tracking-widest text-white/60 uppercase transition hover:border-brand hover:text-white sm:bottom-14 sm:right-12"
      >
        skip ▸
      </button>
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
