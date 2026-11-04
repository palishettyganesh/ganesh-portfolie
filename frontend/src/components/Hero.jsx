import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Github, Linkedin, MapPin } from "lucide-react";
import Terminal from "./Terminal";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero({ profile }) {
  const social = profile?.social || {};
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,#000_10%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[420px] w-[420px] rounded-full bg-indigo/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-content grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          {profile?.isAvailable && (
            <motion.div
              variants={item}
              className="mb-5 inline-flex items-center gap-2 rounded-full card-border px-3.5 py-1.5 text-xs text-muted"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {profile.availability || "Open to opportunities"}
            </motion.div>
          )}

          <motion.h1
            variants={item}
            className="text-balance font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          >
            {profile?.heroTitle || "Full-Stack Web Developer · Android Developer · Cloud Enthusiast"}
          </motion.h1>

          <motion.p variants={item} className="mt-5 max-w-prose text-base text-muted sm:text-lg">
            {profile?.heroSubtitle}
          </motion.p>

          <motion.p variants={item} className="mt-3 font-mono text-sm text-indigo">
            {profile?.name} — {profile?.headline}
          </motion.p>
          {profile?.university && (
            <motion.p variants={item} className="mt-1 text-sm text-muted">
              {profile.university}
            </motion.p>
          )}

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-indigo px-5 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
            >
              View Projects
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full card-border px-5 py-3 text-sm text-ink transition-colors hover:border-indigo"
            >
              <MessageCircle size={15} /> Contact Me
            </a>
          </motion.div>

          {(social.github || social.linkedin || profile?.university) && (
            <motion.div variants={item} className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted">
              {profile?.university && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} className="text-indigo" /> {profile.university}
                </span>
              )}
              {social.github && (
                <a href={social.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink">
                  <Github size={14} /> GitHub
                </a>
              )}
              {social.linkedin && (
                <a href={social.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink">
                  <Linkedin size={14} /> LinkedIn
                </a>
              )}
            </motion.div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center lg:justify-end"
        >
          <Terminal />
        </motion.div>
      </div>
    </section>
  );
}
