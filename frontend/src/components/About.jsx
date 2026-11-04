import { motion } from "framer-motion";
import { Download } from "lucide-react";
import SectionHeading from "./SectionHeading";

const quickFacts = (profile) => {
  const facts = [
    { label: "Role", value: profile?.headline || "Full-Stack Web Developer · Android Developer · Cloud Enthusiast" },
    { label: "Education", value: profile?.university || "NRI Institute of Technology / NRI University" },
  ];
  if (profile?.location) facts.push({ label: "Location", value: profile.location });
  facts.push({ label: "Focus", value: "Scalable web, Android & cloud systems" });
  return facts;
};

export default function About({ profile }) {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-content px-6">
        <SectionHeading
          label="About"
          title="Who I am"
          description="A short introduction — no buzzwords."
        />

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4 text-base leading-relaxed text-muted">
            <p>
              {profile?.bio ||
                "Ganesh Palisetty is a full-stack web and Android developer studying at NRI Institute of Technology, NRI University."}
            </p>
            <p>
              He builds products end to end — from database schema to deployed interface — with a focus on
              scalable, database-driven systems. Currently growing across full-stack web, native Android, and
              cloud architecture.
            </p>
            {profile?.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-indigo px-5 py-2.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
              >
                <Download size={14} /> Download resume
              </a>
            )}
          </div>

          <div className="rounded-2xl card-border bg-surface p-6">
            <h3 className="font-display text-lg font-medium">Quick facts</h3>
            <dl className="mt-4 space-y-3">
              {quickFacts(profile).map((f) => (
                <div key={f.label} className="flex flex-col gap-0.5">
                  <dt className="font-mono text-xs uppercase tracking-wide text-muted">{f.label}</dt>
                  <dd className="text-sm text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
