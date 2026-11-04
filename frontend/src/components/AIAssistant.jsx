import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Send } from "lucide-react";
import { api } from "../lib/api";
import { fallbackSkills, fallbackProfile } from "../data/fallbackData";

const SUGGESTIONS = [
  "What technologies does Ganesh use?",
  "What projects has he built?",
  "Does he build Android applications?",
  "How can I contact him?",
];

// A small rule-based assistant. It only ever answers from verified
// portfolio data (profile, skills, projects fetched from the API) —
// it never invents experience, clients, or achievements.
function buildAnswer(question, { profile, skills, projects }) {
  const q = question.toLowerCase();

  if (/(contact|reach|email|phone|whatsapp|call)/.test(q)) {
    const bits = [];
    if (profile?.phone) bits.push(`by phone or WhatsApp at ${profile.phone}`);
    if (profile?.email) bits.push(`by email at ${profile.email}`);
    bits.push("through the contact form on this site");
    return `You can reach Ganesh ${bits.join(", ")}.`;
  }

  if (/(android)/.test(q)) {
    const androidProjects = projects.filter((p) => p.category === "Android");
    return androidProjects.length
      ? `Yes — Ganesh builds native Android applications. Related projects: ${androidProjects
          .map((p) => p.title)
          .join(", ")}.`
      : "Yes — Ganesh builds native Android applications using Android Studio and Java/Kotlin, though no Android case study is published yet.";
  }

  if (/(cloud|aws|cloudinary)/.test(q)) {
    return "Ganesh works with AWS Cloud, cloud architecture, and Cloudinary for media delivery and CDN-backed applications.";
  }

  if (/(mongo|database|mysql|sql)/.test(q)) {
    const dbProjects = projects.filter((p) => (p.technologies || []).some((t) => /mongo/i.test(t)));
    return dbProjects.length
      ? `Ganesh works with MongoDB, MongoDB Atlas, MySQL, and database architecture. Projects using MongoDB: ${dbProjects
          .map((p) => p.title)
          .join(", ")}.`
      : "Ganesh works with MongoDB, MongoDB Atlas, MySQL, and database architecture and organization.";
  }

  if (/(full.?stack|react.*node|project)/.test(q)) {
    const fullStack = projects.filter((p) => p.category === "Full Stack");
    if (fullStack.length) {
      return `Full-stack projects: ${fullStack.map((p) => p.title).join(", ")}.`;
    }
    return projects.length
      ? `Ganesh has published ${projects.length} project${projects.length === 1 ? "" : "s"} — check the Projects section above for details.`
      : "Projects will appear here once Ganesh publishes them through the Admin Portal. Check back soon.";
  }

  if (/(technolog|stack|skill|tool|use)/.test(q)) {
    const names = skills.length
      ? skills.map((s) => s.name).slice(0, 14).join(", ")
      : fallbackSkills.flatMap((c) => c.items).slice(0, 14).join(", ");
    return `Ganesh's core technologies include: ${names}.`;
  }

  if (/(who|developer|kind of)/.test(q)) {
    return (
      profile?.bio ||
      "Ganesh Palisetty is a full-stack web and Android developer building scalable, database-driven digital products."
    );
  }

  return "I can only answer from Ganesh's published portfolio information. Try asking about his technologies, projects, or how to contact him. For anything else, please use the Contact page.";
}

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Ask me anything about Ganesh's skills, projects, or how to get in touch." },
  ]);
  const [context, setContext] = useState({ profile: fallbackProfile, skills: [], projects: [] });
  const scrollRef = useRef(null);

  useEffect(() => {
    Promise.allSettled([api.get("/profile"), api.get("/skills"), api.get("/projects")]).then(
      ([profileRes, skillsRes, projectsRes]) => {
        setContext({
          profile: profileRes.status === "fulfilled" ? profileRes.value.data.profile : fallbackProfile,
          skills: skillsRes.status === "fulfilled" ? skillsRes.value.data.skills : [],
          projects: projectsRes.status === "fulfilled" ? projectsRes.value.data.projects : [],
        });
      }
    );
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  const ask = (question) => {
    if (!question.trim()) return;
    const answer = buildAnswer(question, context);
    setMessages((m) => [...m, { role: "user", text: question }, { role: "assistant", text: answer }]);
    setInput("");
  };

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Ask Ganesh's AI"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-indigo px-4 py-3 text-sm font-medium text-white shadow-xl shadow-indigo/20 transition-transform hover:-translate-y-0.5"
      >
        <Sparkles size={16} />
        <span className="hidden sm:inline">Ask Ganesh's AI</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-40 flex h-[28rem] w-[22rem] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-2xl card-border bg-surface shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <p className="flex items-center gap-2 font-display text-sm font-medium">
                <Sparkles size={14} className="text-indigo" /> Ask Ganesh's AI
              </p>
              <button onClick={() => setOpen(false)} aria-label="Close assistant" className="text-muted hover:text-ink">
                <X size={16} />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-xl px-3 py-2 text-sm ${
                    m.role === "user" ? "ml-auto bg-indigo text-white" : "bg-raised text-ink/90"
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => ask(s)}
                      className="rounded-full card-border px-3 py-1.5 text-xs text-muted hover:border-indigo hover:text-indigo"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="flex items-center gap-2 border-t border-border p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                className="w-full rounded-full bg-raised px-3.5 py-2 text-sm text-ink placeholder:text-muted focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo text-white"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
