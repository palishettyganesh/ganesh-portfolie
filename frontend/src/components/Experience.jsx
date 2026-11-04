import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Milestone, FolderGit2, Users, Award, Trophy } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { api } from "../lib/api";
import { fallbackExperience } from "../data/fallbackData";

const iconMap = {
  Education: GraduationCap,
  Milestone: Milestone,
  Project: FolderGit2,
  Leadership: Users,
  Certification: Award,
  Achievement: Trophy,
};

function formatDate(d) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export default function Experience() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .get("/experience")
      .then(({ data }) => active && setEntries(data.experience || []))
      .catch(() => active && setEntries(fallbackExperience))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const data = entries.length ? entries : fallbackExperience;

  if (loading) {
    return (
      <section id="experience" className="py-20 sm:py-28">
        <div className="mx-auto max-w-content px-6">
          <SectionHeading label="Journey" title="Experience & education" description="Loading..." />
        </div>
      </section>
    );
  }

  if (!data.length) {
    return (
      <section id="experience" className="py-20 sm:py-28">
        <div className="mx-auto max-w-content px-6">
          <SectionHeading label="Journey" title="Experience & education" description="No entries yet." />
        </div>
      </section>
    );
  }

  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="mx-auto max-w-content px-6">
        <SectionHeading
          label="Journey"
          title="Experience & education"
          description="Education, technical milestones, and achievements — kept current from the Admin Portal."
        />

        <div className="relative border-l border-border pl-8">
          {data.map((entry, i) => {
            const Icon = iconMap[entry.type] || Milestone;
            const bullets = (entry.description || "").split("\n").filter(Boolean);
            return (
              <motion.div
                key={entry._id || entry.title}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="relative mb-10 last:mb-0"
              >
                <span className="absolute -left-[2.55rem] flex h-8 w-8 items-center justify-center rounded-full border border-indigo/40 bg-surface text-indigo">
                  <Icon size={14} />
                </span>
                <div className="rounded-2xl card-border bg-surface p-6">
                  <div className="mb-1 flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
                    <span className="text-cyan">{entry.type}</span>
                    {entry.startDate && (
                      <span>
                        {formatDate(entry.startDate)} — {entry.isOngoing ? "Present" : formatDate(entry.endDate)}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-medium">{entry.title}</h3>
                  {entry.organization && (
                    <p className="mt-0.5 text-sm text-indigo">{entry.organization}</p>
                  )}
                  {bullets.length > 1 ? (
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
                      {bullets.map((b, j) => (
                        <li key={j}>{b}</li>
                      ))}
                    </ul>
                  ) : (
                    entry.description && <p className="mt-3 text-sm text-muted">{entry.description}</p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
