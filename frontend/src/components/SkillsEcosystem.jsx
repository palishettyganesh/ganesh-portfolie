import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { fallbackSkills } from "../data/fallbackData";

export default function SkillsEcosystem({ skills }) {
  // Normalize either API shape ([{name, category}]) or fallback shape
  // ([{category, items:[names]}]) into one grouped structure.
  const grouped = useMemo(() => {
    if (skills && skills.length && skills[0].name) {
      const map = {};
      skills.forEach((s) => {
        map[s.category] = map[s.category] || [];
        map[s.category].push(s);
      });
      return Object.entries(map).map(([category, items]) => ({ category, items }));
    }
    return fallbackSkills.map((c) => ({
      category: c.category,
      items: c.items.map((name) => ({ name })),
    }));
  }, [skills]);

  const categories = ["All", ...grouped.map((g) => g.category)];
  const [active, setActive] = useState("All");
  const [hovered, setHovered] = useState(null);

  const visible =
    active === "All" ? grouped : grouped.filter((g) => g.category === active);

  return (
    <section id="skills" className="py-24 sm:py-32">
      <div className="mx-auto max-w-content px-6">
        <SectionHeading
          label="Skills"
          title="A working technology ecosystem"
          description="Every technology here is one Ganesh actively builds with — organized by where it sits in the stack."
        />

        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                active === cat
                  ? "bg-indigo text-white"
                  : "card-border text-muted hover:text-ink"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="space-y-10"
            >
              {visible.map((group) => (
                <div key={group.category}>
                  <h3 className="mb-4 font-mono text-xs uppercase tracking-wide text-muted">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {group.items.map((skill) => (
                      <div
                        key={skill.name}
                        onMouseEnter={() => setHovered(skill.name)}
                        onMouseLeave={() => setHovered(null)}
                        className="group relative rounded-xl card-border bg-surface px-4 py-2.5 text-sm text-ink/90 transition-colors hover:border-indigo hover:bg-indigo-soft"
                      >
                        {skill.name}
                        {skill.description && hovered === skill.name && (
                          <div className="absolute left-0 top-full z-10 mt-2 w-56 rounded-xl card-border bg-raised p-3 text-xs text-muted shadow-xl">
                            {skill.description}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
