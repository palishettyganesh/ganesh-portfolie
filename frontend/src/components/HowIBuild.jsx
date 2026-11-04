import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { howIBuildSteps } from "../data/fallbackData";

export default function HowIBuild() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-content px-6">
        <SectionHeading
          label="Process"
          title="How I build"
          description="A consistent, six-step process behind every project — not just code, but a way of working."
        />

        <div className="grid gap-px overflow-hidden rounded-2xl card-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {howIBuildSteps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="bg-surface p-7"
            >
              <span className="font-mono text-sm text-indigo">{s.step}</span>
              <h3 className="mt-3 font-display text-lg font-medium">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
