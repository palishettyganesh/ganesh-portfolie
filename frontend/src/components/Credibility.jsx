import { motion } from "framer-motion";
import { Code2, Smartphone, Cloud, Database, Users } from "lucide-react";
import { credibilityItems } from "../data/fallbackData";

const icons = [Code2, Smartphone, Cloud, Database, Users];

export default function Credibility() {
  return (
    <section className="border-y border-border py-14">
      <div className="mx-auto max-w-content px-6">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {credibilityItems.map((cap, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="flex flex-col gap-3"
              >
                <Icon size={20} className="text-indigo" />
                <p className="font-display text-sm font-medium leading-snug">{cap.title}</p>
                <p className="text-xs leading-relaxed text-muted">{cap.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
