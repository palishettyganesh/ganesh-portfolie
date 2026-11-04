import { motion } from "framer-motion";
import { Users, MessagesSquare, ClipboardList, GraduationCap } from "lucide-react";
import SectionHeading from "./SectionHeading";

const pillars = [
  {
    icon: Users,
    title: "Team leadership",
    description: "Coordinating people and priorities so the team moves in one direction.",
  },
  {
    icon: MessagesSquare,
    title: "Technical communication",
    description: "Explaining technical decisions clearly to both engineers and non-engineers.",
  },
  {
    icon: ClipboardList,
    title: "Task & project coordination",
    description: "Breaking work into clear tasks and keeping projects organized end to end.",
  },
  {
    icon: GraduationCap,
    title: "Mentoring & technical instruction",
    description: "Guiding others through concepts and helping them build real skill.",
  },
];

export default function Leadership() {
  return (
    <section id="leadership" className="py-24 sm:py-32">
      <div className="mx-auto max-w-content px-6">
        <SectionHeading
          label="Leadership"
          title="Beyond writing code"
          description="Building software is a team effort — here's how Ganesh contributes to that side of it."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="rounded-2xl card-border bg-surface p-7"
            >
              <p.icon size={20} className="mb-4 text-indigo" />
              <h3 className="font-display text-lg font-medium">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
