import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Home, User, Layers, FolderGit2, Clock, Mail, Download,
  Github, Linkedin, ShieldCheck, Search, Moon, Sun,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { api } from "../lib/api";

export default function CommandPalette({ open, onClose, profile }) {
  const [query, setQuery] = useState("");
  const [projects, setProjects] = useState([]);
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (!open) return;
    api.get("/projects").then(({ data }) => setProjects(data.projects || [])).catch(() => {});
  }, [open]);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const go = (hash) => {
    if (window.location.pathname !== "/") {
      navigate("/" + hash);
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    }
    onClose();
  };

  const commands = useMemo(() => {
    const base = [
      { label: "Home", hint: "G", icon: Home, action: () => go("#home") },
      { label: "About", hint: "A", icon: User, action: () => go("#about") },
      { label: "Skills", hint: "S", icon: Layers, action: () => go("#skills") },
      { label: "Projects", hint: "P", icon: FolderGit2, action: () => go("#projects") },
      { label: "Experience", hint: "E", icon: Clock, action: () => go("#experience") },
      { label: "Contact", hint: "C", icon: Mail, action: () => go("#contact") },
    ];
    const projectCmds = projects.map((p) => ({
      label: p.title,
      hint: "Project",
      icon: FolderGit2,
      action: () => {
        navigate(`/projects/${p.slug}`);
        onClose();
      },
    }));
    const extras = [
      profile?.resumeUrl && {
        label: "Download resume",
        hint: "R",
        icon: Download,
        action: () => window.open(profile.resumeUrl, "_blank"),
      },
      profile?.social?.github && {
        label: "GitHub",
        hint: "Gh",
        icon: Github,
        action: () => window.open(profile.social.github, "_blank"),
      },
      profile?.social?.linkedin && {
        label: "LinkedIn",
        hint: "Li",
        icon: Linkedin,
        action: () => window.open(profile.social.linkedin, "_blank"),
      },
      {
        label: `Switch to ${theme === "dark" ? "light" : "dark"} mode`,
        hint: "T",
        icon: theme === "dark" ? Sun : Moon,
        action: () => {
          toggleTheme();
          onClose();
        },
      },
      { label: "Admin", hint: "Ad", icon: ShieldCheck, action: () => navigate("/admin") },
    ].filter(Boolean);
    return [...base, ...projectCmds, ...extras];
  }, [profile, projects, theme, toggleTheme, navigate]);

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 px-4 pt-24 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="w-full max-w-lg overflow-hidden rounded-2xl card-border bg-surface shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Search size={16} className="text-muted" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command..."
                className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
              />
              <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted">
                Esc
              </kbd>
            </div>
            <ul className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && (
                <li className="px-3 py-6 text-center text-sm text-muted">No matching commands.</li>
              )}
              {filtered.map(({ label, icon: Icon, action, hint }) => (
                <li key={label}>
                  <button
                    onClick={action}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-ink hover:bg-raised"
                  >
                    <Icon size={15} className="text-indigo" />
                    <span className="flex-1">{label}</span>
                    {hint && (
                      <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted">
                        {hint}
                      </kbd>
                    )}
                  </button>
                </li>
              ))}
            </ul>
            <div className="border-t border-border px-4 py-2 text-xs text-muted">
              Tip: press Ctrl+K (or ⌘K) anytime to open this menu.
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
