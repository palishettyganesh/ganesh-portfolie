import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function ArchitectureDiagram({ steps }) {
  const [active, setActive] = useState(null);
  if (!steps?.length) return null;

  return (
    <div className="flex flex-col items-center">
      {steps.map((step, i) => (
        <div key={step.label} className="flex flex-col items-center">
          <motion.button
            onClick={() => setActive(active === i ? null : i)}
            whileHover={{ y: -2 }}
            className={`w-full max-w-sm rounded-xl border px-5 py-3.5 text-center text-sm font-medium transition-colors ${
              active === i ? "border-indigo bg-indigo-soft text-indigo" : "card-border bg-surface text-ink"
            }`}
          >
            {step.label}
          </motion.button>
          {active === i && step.description && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="max-w-sm px-4 py-2 text-center text-xs text-muted"
            >
              {step.description}
            </motion.p>
          )}
          {i < steps.length - 1 && <ChevronDown size={16} className="my-1 text-muted" />}
        </div>
      ))}
    </div>
  );
}
