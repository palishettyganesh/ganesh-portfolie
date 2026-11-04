import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, Github, Linkedin, MessageCircle, CheckCircle2, Loader2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { api } from "../lib/api";

export default function Contact({ profile }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    projectType: "",
    timeline: "",
    website: "", // honeypot
  });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      await api.post("/messages", form);
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "", projectType: "", timeline: "", website: "" });
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong. Please try again.");
    }
  };

  const phoneDigits = profile?.phone?.replace(/[^\d+]/g, "");

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-content px-6">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              label="Contact"
              title="Let's build something great."
              description="Have an idea, project, collaboration, or opportunity? Let's talk."
            />

            <div className="space-y-3">
              {profile?.phone && (
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full card-border text-indigo">
                    <Phone size={16} />
                  </span>
                  <a href={`tel:${phoneDigits}`} className="text-sm text-ink hover:text-indigo">
                    {profile.phone}
                  </a>
                  <a
                    href={`https://wa.me/${phoneDigits?.replace("+", "")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full card-border px-3 py-1 text-xs text-muted hover:border-indigo hover:text-indigo"
                  >
                    WhatsApp
                  </a>
                </div>
              )}
              {profile?.email && (
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full card-border text-indigo">
                    <Mail size={16} />
                  </span>
                  <a href={`mailto:${profile.email}`} className="text-sm text-ink hover:text-indigo">
                    {profile.email}
                  </a>
                </div>
              )}
              {profile?.social?.github && (
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full card-border text-indigo">
                    <Github size={16} />
                  </span>
                  <a href={profile.social.github} target="_blank" rel="noreferrer" className="text-sm text-ink hover:text-indigo">
                    GitHub
                  </a>
                </div>
              )}
              {profile?.social?.linkedin && (
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full card-border text-indigo">
                    <Linkedin size={16} />
                  </span>
                  <a href={profile.social.linkedin} target="_blank" rel="noreferrer" className="text-sm text-ink hover:text-indigo">
                    LinkedIn
                  </a>
                </div>
              )}
            </div>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="rounded-2xl card-border bg-surface p-7"
          >
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center gap-3 py-16 text-center"
              >
                <CheckCircle2 size={36} className="text-emerald-400" />
                <p className="font-display text-lg font-medium">Message received</p>
                <p className="max-w-xs text-sm text-muted">
                  Thanks for reaching out. Your message has been received.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-2 text-sm text-indigo hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <>
                {/* Honeypot — hidden from real visitors, catches simple bots */}
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={handleChange}
                  className="hidden"
                  tabIndex="-1"
                  autoComplete="off"
                />
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="text-sm">
                    <span className="mb-1.5 block text-muted">Name *</span>
                    <input
                      required
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 text-ink focus:border-indigo focus:outline-none"
                    />
                  </label>
                  <label className="text-sm">
                    <span className="mb-1.5 block text-muted">Email *</span>
                    <input
                      required
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 text-ink focus:border-indigo focus:outline-none"
                    />
                  </label>
                </div>
                <label className="mt-5 block text-sm">
                  <span className="mb-1.5 block text-muted">Subject</span>
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 text-ink focus:border-indigo focus:outline-none"
                  />
                </label>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <label className="text-sm">
                    <span className="mb-1.5 block text-muted">Project type (optional)</span>
                    <input
                      name="projectType"
                      value={form.projectType}
                      onChange={handleChange}
                      placeholder="Web, Android, cloud..."
                      className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 text-ink placeholder:text-muted/70 focus:border-indigo focus:outline-none"
                    />
                  </label>
                  <label className="text-sm">
                    <span className="mb-1.5 block text-muted">Timeline (optional)</span>
                    <input
                      name="timeline"
                      value={form.timeline}
                      onChange={handleChange}
                      placeholder="e.g. next month"
                      className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 text-ink placeholder:text-muted/70 focus:border-indigo focus:outline-none"
                    />
                  </label>
                </div>
                <label className="mt-5 block text-sm">
                  <span className="mb-1.5 block text-muted">Message *</span>
                  <textarea
                    required
                    rows={5}
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    className="w-full resize-none rounded-xl card-border bg-raised px-3.5 py-2.5 text-ink focus:border-indigo focus:outline-none"
                  />
                </label>

                {status === "error" && (
                  <p className="mt-3 text-sm text-red-400">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-indigo px-5 py-3 text-sm font-medium text-white transition-opacity disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 size={15} className="animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      <MessageCircle size={15} /> Send message
                    </>
                  )}
                </button>
              </>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
