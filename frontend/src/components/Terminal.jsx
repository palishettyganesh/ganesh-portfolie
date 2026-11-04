import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LINES = [
  { prompt: "whoami", output: ["Ganesh Palisetty"] },
  { prompt: "role", output: ["Full-Stack Developer", "Android Developer", "Cloud Engineer"] },
  { prompt: "stack", output: ["React · Node.js · MongoDB · AWS · Android"] },
  { prompt: "status", output: ["Building something meaningful..."] },
];

export default function Terminal() {
  const [visibleLines, setVisibleLines] = useState(0);
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduced) {
      setVisibleLines(LINES.length);
      return;
    }
    if (visibleLines >= LINES.length) return;
    const timer = setTimeout(() => setVisibleLines((v) => v + 1), 550);
    return () => clearTimeout(timer);
  }, [visibleLines, reduced]);

  return (
    <div className="w-full max-w-sm overflow-hidden rounded-2xl card-border bg-[#0A0C11] shadow-xl">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-2 font-mono text-[11px] text-muted">ganesh — zsh</span>
      </div>
      <div className="min-h-[160px] space-y-2 p-4 font-mono text-[12px] leading-relaxed">
        {LINES.slice(0, visibleLines).map((line, i) => (
          <motion.div
            key={line.prompt}
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <p className="text-cyan">
              <span className="text-indigo">$</span> {line.prompt}
            </p>
            {line.output.map((o) => (
              <p key={o} className="pl-3 text-ink/85">
                {o}
              </p>
            ))}
          </motion.div>
        ))}
        <span className="inline-block h-4 w-2 animate-blink bg-indigo align-middle" />
      </div>
    </div>
  );
}
