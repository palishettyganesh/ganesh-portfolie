import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const NODES = [
  { name: "React", use: "Building interactive, component-based interfaces." },
  { name: "Node.js", use: "Running the server-side JavaScript runtime." },
  { name: "Express.js", use: "Structuring REST APIs and routing." },
  { name: "MongoDB", use: "Storing flexible, document-based data." },
  { name: "AWS", use: "Hosting and scaling cloud infrastructure." },
  { name: "Android Studio", use: "Developing native Android applications." },
  { name: "Tailwind CSS", use: "Styling interfaces with utility-first CSS." },
  { name: "Cloudinary", use: "Delivering optimized media over a CDN." },
  { name: "GitHub", use: "Version control and collaboration." },
];

export default function TechConstellation() {
const [active, setActive] = useState(null);
  const radius = 42; // percentage of container

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-content px-6">
        <SectionHeading
          label="Ecosystem"
          title="How the pieces connect"
          description="Hover or focus a technology to see what it is used for."
        />

        {/* Plain list fallback for mobile and screen readers */}
        <div className="md:hidden">
          <ul className="space-y-2">
            {NODES.map((node) => (
              <li key={node.name} className="rounded-xl card-border bg-surface px-4 py-3">
                <p className="font-medium text-ink">{node.name}</p>
                <p className="text-sm text-muted">{node.use}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden md:block">
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
              {NODES.map((node, i) => {
                const angle = (i / NODES.length) * 2 * Math.PI - Math.PI / 2;
                const x = 50 + radius * Math.cos(angle);
                const y = 50 + radius * Math.sin(angle);
                return (
                  <line
                    key={node.name}
                    x1="50%"
                    y1="50%"
                    x2={`${x}%`}
                    y2={`${y}%`}
                    stroke="var(--border-color)"
                    strokeWidth={active === node.name ? 1.5 : 1}
                    style={{ transition: "stroke 0.2s" }}
                  />
                );
              })}
            </svg>

            <div className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-indigo/40 bg-surface font-display text-sm font-semibold text-indigo shadow-lg">
              GP
            </div>

            {NODES.map((node, i) => {
              const angle = (i / NODES.length) * 2 * Math.PI - Math.PI / 2;
              const x = 50 + radius * Math.cos(angle);
              const y = 50 + radius * Math.sin(angle);
              return (
                <motion.button
                  key={node.name}
                  type="button"
                  onMouseEnter={() => setActive(node.name)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(node.name)}
                  onBlur={() => setActive(null)}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full card-border bg-surface px-3 py-1.5 text-xs text-ink/90 transition-colors hover:border-indigo hover:text-indigo focus:border-indigo focus:text-indigo"
                  whileHover={{ scale: 1.06 }}
                  aria-label={`${node.name}: ${node.use}`}
                >
                  {node.name}
                </motion.button>
              );
            })}
          </div>

          <p className="mx-auto mt-4 h-6 max-w-md text-center text-sm text-muted" aria-live="polite">
            {active ? NODES.find((n) => n.name === active)?.use : "Hover or focus a technology."}
          </p>

          <p className="mx-auto mt-2 max-w-md text-center text-xs text-muted">
            Legend: center node is Ganesh; outer nodes are technologies; lines show how they connect.
          </p>
        </div>
      </div>
    </section>
  );
}
