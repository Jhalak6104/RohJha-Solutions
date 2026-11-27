import { MotionConfig } from "motion/react";
import { Contact, Marquee } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { IntroGate } from "@/components/Intro";
import { Logo } from "@/components/Logo";
import { Nav } from "@/components/Nav";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <IntroGate>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Contact />
      </main>
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-white/50 sm:flex-row">
          <Logo className="!h-9 opacity-80" />
          <p>© 2026 RoJha Solutions. Websites · Apps · Maintenance.</p>
        </div>
      </footer>
      </IntroGate>
    </MotionConfig>
  );
}
