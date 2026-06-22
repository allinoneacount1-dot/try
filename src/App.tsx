import { motion } from "framer-motion";
import FadingVideo from "./components/FadingVideo";
import BlurText from "./components/BlurText";
import {
  ArrowUpRight,
  Play,
  ClockIcon,
  GlobeIcon,
  ImageIcon,
  MovieIcon,
  LightbulbIcon,
} from "./components/Icons";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  initial: { filter: "blur(10px)", opacity: 0, y: 20 },
  animate: { filter: "blur(0px)", opacity: 1, y: 0 },
  transition: { duration: 0.8, ease },
};

type Page = "work" | "studio" | "services" | "journal" | "contact";

const navLinks: { label: string; page: Page }[] = [
  { label: "Work", page: "work" },
  { label: "Studio", page: "studio" },
  { label: "Services", page: "services" },
  { label: "Journal", page: "journal" },
  { label: "Contact", page: "contact" },
];

const logos = ["Aeon", "Vela", "Apex", "Orbit", "Zeno"];

const showreelUrl =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260619_191346_9d19d66e-86a4-47f7-8dc6-712c1788c3b2.mp4";

function scrollToPage(page: Page) {
  const el = document.getElementById(page);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

export default function App() {
  return (
    <main>
      {/* ─── HERO ─── */}
      <section className="h-screen overflow-hidden bg-black relative">
        <FadingVideo
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260619_191346_9d19d66e-86a4-47f7-8dc6-712c1788c3b2.mp4"
          className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0"
          style={{ width: "120%", height: "120%" }}
        />

        <div className="relative z-10 flex flex-col h-full">
          {/* Navbar */}
          <nav className="fixed top-4 left-0 right-0 z-50 flex items-center justify-between px-8 lg:px-16">
            <a
              href="#"
              className="liquid-glass h-12 w-12 rounded-full flex items-center justify-center font-heading italic text-2xl text-white"
            >
              a
            </a>
            <div className="hidden md:flex items-center liquid-glass rounded-full px-1.5 py-1.5 gap-1">
              {navLinks.map(({ label, page }) => (
                <button
                  key={label}
                  onClick={() => scrollToPage(page)}
                  className="px-3 py-2 text-sm font-medium text-white/90 font-body hover:text-white transition-colors duration-200"
                >
                  {label}
                </button>
              ))}
              <a
                href="mailto:hello@kimiagent.studio"
                className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-full text-sm font-medium font-body hover:opacity-90 transition-opacity"
              >
                Start a Project
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
            <div className="h-12 w-12" />
          </nav>

          {/* Main Content */}
          <div className="flex-1 flex flex-col items-center justify-center pt-24 px-4 text-center">
            <motion.div
              className="liquid-glass rounded-full px-4 py-1.5 inline-flex items-center gap-2"
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.4 }}
            >
              <span className="bg-white text-black text-[10px] font-bold px-1.5 py-0.5 rounded font-body leading-none">
                New
              </span>
              <span className="text-xs text-white/80 font-body tracking-tight">
                Booking Q3 2026 engagements — limited capacity
              </span>
            </motion.div>

            <div className="mt-6 max-w-3xl">
              <BlurText
                text="Crafted Digital Experiences Built to Outlast Trends"
                className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-white leading-[0.8] tracking-[-4px]"
              />
            </div>

            <motion.p
              className="text-sm md:text-base text-white/80 max-w-2xl font-body font-light leading-tight mt-4"
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.8 }}
            >
              We are a small studio of designers and engineers shaping
              brand-defining websites for ambitious companies. Precise
              typography, cinematic motion, and code you can be proud of.
            </motion.p>

            <motion.div
              className="flex gap-6 mt-6"
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 1.1 }}
            >
              <a
                href="mailto:hello@kimiagent.studio"
                className="liquid-glass-strong rounded-full px-5 py-2.5 flex items-center gap-2 text-sm font-medium font-body hover:opacity-90 transition-opacity"
              >
                Start a Project
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={showreelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-medium font-body text-white/80 hover:text-white transition-colors"
              >
                <Play className="w-4 h-4" />
                Watch Showreel
              </a>
            </motion.div>

            <motion.div
              className="flex gap-4 mt-8"
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 1.3 }}
            >
              <div className="liquid-glass p-5 w-[220px] rounded-[1.25rem] text-left">
                <ClockIcon className="w-5 h-5 text-white/70" />
                <p className="text-4xl font-heading italic tracking-[-1px] leading-none mt-4 text-white">
                  6 Weeks
                </p>
                <p className="text-xs text-white/70 font-body mt-1 leading-snug">
                  Average End-to-End Launch Time
                </p>
              </div>
              <div className="liquid-glass p-5 w-[220px] rounded-[1.25rem] text-left">
                <GlobeIcon className="w-5 h-5 text-white/70" />
                <p className="text-4xl font-heading italic tracking-[-1px] leading-none mt-4 text-white">
                  140+
                </p>
                <p className="text-xs text-white/70 font-body mt-1 leading-snug">
                  Brands Shipped Across Four Continents
                </p>
              </div>
            </motion.div>
          </div>

          {/* Bottom trust bar */}
          <motion.div
            className="flex flex-col items-center gap-4 pb-8"
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 1.4 }}
          >
            <div className="liquid-glass rounded-full px-4 py-1.5">
              <span className="text-[11px] text-white/70 font-body whitespace-nowrap">
                Trusted by founders, operators, and creative directors worldwide
              </span>
            </div>
            <div className="flex gap-12 md:gap-16">
              {logos.map((name) => (
                <span
                  key={name}
                  className="font-heading italic text-2xl md:text-3xl tracking-tight text-white/60"
                >
                  {name}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── CAPABILITIES ─── */}
      <section
        id="services"
        className="min-h-screen overflow-hidden bg-black relative"
      >
        <FadingVideo
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_093722_ccfc7ebf-182f-419f-8a62-2dc02db7dd9d.mp4"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        <div className="relative z-10 px-8 md:px-16 lg:px-20 pt-24 pb-10 flex flex-col min-h-screen">
          <div className="mb-auto">
            <p className="text-sm font-body text-white/80 mb-6">// Capabilities</p>
            <h2 className="font-heading italic text-6xl md:text-7xl lg:text-[6rem] leading-[0.9] tracking-[-3px] text-white whitespace-pre-line">
              {"Studio craft,\nend to end"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            {/* Design */}
            <div className="liquid-glass rounded-[1.25rem] p-6 min-h-[360px] flex flex-col">
              <div className="flex items-start justify-between gap-4">
                <div className="liquid-glass h-11 w-11 rounded-[0.75rem] flex items-center justify-center shrink-0">
                  <ImageIcon className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-wrap gap-1.5 justify-end">
                  {["Brand Systems", "Art Direction", "Visual Identity", "Motion"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="liquid-glass rounded-full px-3 py-1 text-[11px] text-white/90 font-body whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
              <div className="flex-1" />
              <h3 className="font-heading italic text-3xl md:text-4xl tracking-[-1px] leading-none text-white">
                Design
              </h3>
              <p className="text-sm text-white/90 font-body font-light leading-snug max-w-[32ch] mt-2">
                We shape identities and interfaces that feel unmistakably yours
                — typographic systems, component libraries, and art-directed
                pages that scale without losing soul.
              </p>
            </div>

            {/* Engineering */}
            <div className="liquid-glass rounded-[1.25rem] p-6 min-h-[360px] flex flex-col">
              <div className="flex items-start justify-between gap-4">
                <div className="liquid-glass h-11 w-11 rounded-[0.75rem] flex items-center justify-center shrink-0">
                  <MovieIcon className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-wrap gap-1.5 justify-end">
                  {["React", "Next.js", "Headless CMS", "Edge-Ready"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="liquid-glass rounded-full px-3 py-1 text-[11px] text-white/90 font-body whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
              <div className="flex-1" />
              <h3 className="font-heading italic text-3xl md:text-4xl tracking-[-1px] leading-none text-white">
                Engineering
              </h3>
              <p className="text-sm text-white/90 font-body font-light leading-snug max-w-[32ch] mt-2">
                Production-grade front-ends built on modern stacks. Performant,
                accessible, and instrumented — with code your team will enjoy
                extending long after launch.
              </p>
            </div>

            {/* Growth */}
            <div className="liquid-glass rounded-[1.25rem] p-6 min-h-[360px] flex flex-col">
              <div className="flex items-start justify-between gap-4">
                <div className="liquid-glass h-11 w-11 rounded-[0.75rem] flex items-center justify-center shrink-0">
                  <LightbulbIcon className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-wrap gap-1.5 justify-end">
                  {["SEO", "Analytics", "A/B Testing", "Retention"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="liquid-glass rounded-full px-3 py-1 text-[11px] text-white/90 font-body whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
              <div className="flex-1" />
              <h3 className="font-heading italic text-3xl md:text-4xl tracking-[-1px] leading-none text-white">
                Growth
              </h3>
              <p className="text-sm text-white/90 font-body font-light leading-snug max-w-[32ch] mt-2">
                Launch is the starting line. We partner with your team on
                conversion, content, and iteration loops that turn a beautiful
                site into a compounding asset.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WORK ─── */}
      <section id="work" className="min-h-screen bg-black flex items-center justify-center px-8">
        <div className="text-center">
          <p className="text-sm font-body text-white/60 mb-4">// Work</p>
          <h2 className="font-heading italic text-5xl md:text-7xl tracking-[-2px] text-white">
            Selected Projects
          </h2>
          <p className="text-white/50 font-body text-sm mt-4 max-w-md mx-auto">
            Portfolio coming soon.
          </p>
        </div>
      </section>

      {/* ─── STUDIO ─── */}
      <section id="studio" className="min-h-screen bg-black flex items-center justify-center px-8">
        <div className="text-center">
          <p className="text-sm font-body text-white/60 mb-4">// Studio</p>
          <h2 className="font-heading italic text-5xl md:text-7xl tracking-[-2px] text-white">
            About the Studio
          </h2>
          <p className="text-white/50 font-body text-sm mt-4 max-w-md mx-auto">
            Story and philosophy coming soon.
          </p>
        </div>
      </section>

      {/* ─── JOURNAL ─── */}
      <section id="journal" className="min-h-screen bg-black flex items-center justify-center px-8">
        <div className="text-center">
          <p className="text-sm font-body text-white/60 mb-4">// Journal</p>
          <h2 className="font-heading italic text-5xl md:text-7xl tracking-[-2px] text-white">
            Thoughts & Insights
          </h2>
          <p className="text-white/50 font-body text-sm mt-4 max-w-md mx-auto">
            Articles coming soon.
          </p>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section id="contact" className="min-h-screen bg-black flex items-center justify-center px-8">
        <div className="text-center">
          <p className="text-sm font-body text-white/60 mb-4">// Contact</p>
          <h2 className="font-heading italic text-5xl md:text-7xl tracking-[-2px] text-white">
            Let's Work Together
          </h2>
          <a
            href="mailto:hello@kimiagent.studio"
            className="inline-block mt-6 liquid-glass-strong rounded-full px-6 py-3 text-sm font-medium font-body text-white hover:opacity-90 transition-opacity"
          >
            hello@kimiagent.studio
          </a>
        </div>
      </section>
    </main>
  );
}
