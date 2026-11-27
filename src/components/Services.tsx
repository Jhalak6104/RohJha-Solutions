"use client";

import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { Bug, Gauge, Globe, Layers, PenSquare, Smartphone, Wrench, type LucideIcon } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const SERVICES: { icon: LucideIcon; title: string; body: string; tags: string[] }[] = [
  {
    icon: Globe,
    title: "Websites",
    body: "Fast, modern sites for your business — landing pages, portfolios, stores and dashboards.",
    tags: ["Responsive", "SEO-ready", "Blazing fast"],
  },
  {
    icon: Smartphone,
    title: "Android & iOS Apps",
    body: "One codebase, two app stores. Polished mobile apps built to your exact needs.",
    tags: ["Play Store", "App Store", "On demand"],
  },
  {
    icon: Wrench,
    title: "Website Rescue",
    body: "Broken, slow or outdated site? We diagnose it, fix it and keep it running.",
    tags: ["Bug fixes", "Speed-ups", "Maintenance"],
  },
];

const FIXES = [
  { icon: Bug, label: "Fix Bugs" },
  { icon: Gauge, label: "Improve Speed" },
  { icon: Layers, label: "Update Content" },
  { icon: PenSquare, label: "Redesign Your Site" },
];

function Card({ s, i }: { s: (typeof SERVICES)[number]; i: number }) {
  const x = useMotionValue(-999);
  const y = useMotionValue(-999);
  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${x}px ${y}px, rgba(255,31,31,0.18), transparent 70%)`;
  const Icon = s.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: i * 0.12, ease }}
      whileHover={{ y: -6 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => {
        x.set(-999);
        y.set(-999);
      }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition-colors hover:border-brand/40"
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />
      <div className="relative">
        <div className="mb-6 inline-flex size-12 items-center justify-center rounded-2xl border border-brand/40 bg-brand/10 text-brand transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
          <Icon className="size-6" />
        </div>
        <h3 className="font-display text-2xl font-bold">{s.title}</h3>
        <p className="mt-3 text-white/60">{s.body}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {s.tags.map((t) => (
            <li key={t} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease }}
        className="mb-14 max-w-2xl"
      >
        <p className="mb-3 text-xs font-medium tracking-[0.35em] text-brand uppercase">What we do</p>
        <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Everything your business needs online.
        </h2>
      </motion.div>

      <div className="grid gap-5 md:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Card key={s.title} s={s} i={i} />
        ))}
      </div>

      {/* "No team required" strip */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, ease }}
        className="mt-5 grid items-center gap-8 rounded-3xl border border-brand/30 bg-gradient-to-br from-brand/15 via-transparent to-transparent p-8 md:grid-cols-[1fr_auto]"
      >
        <div>
          <h3 className="font-display text-2xl font-bold sm:text-3xl">No team required.</h3>
          <p className="mt-2 text-white/60">Just a call — and your site gets fixed.</p>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {FIXES.map(({ icon: Icon, label }, i) => (
            <motion.li
              key={label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.08, type: "spring", stiffness: 220, damping: 16 }}
              className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-black/40 px-4 py-4 text-center text-sm"
            >
              <Icon className="size-5 text-brand" />
              {label}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
