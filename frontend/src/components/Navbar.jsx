import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Command, Download } from "lucide-react";
import { navLinks } from "../data/fallbackData";
import ThemeToggle from "./ThemeToggle";

export default function Navbar({ onOpenPalette, profile }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const location = useLocation();
  const navigate = useNavigate();
  const onHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!onHome) return;
    const sections = navLinks.map((l) => document.querySelector(l.href));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, [onHome]);

  const handleNav = (href) => {
    setOpen(false);
    if (onHome) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/" + href);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "py-2" : "py-4"}`}>
      <div
        className={`mx-auto flex max-w-content items-center justify-between rounded-2xl px-4 transition-all duration-300 sm:px-6 ${
          scrolled ? "card-border bg-surface/80 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <Link
          to="/"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface font-display text-sm font-semibold text-indigo"
          aria-label="Ganesh Palisetty — home"
        >
          GP
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                active === link.href.slice(1) && onHome
                  ? "bg-indigo-soft text-indigo"
                  : "text-muted hover:text-ink"
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenPalette}
            className="hidden items-center gap-1.5 rounded-full card-border px-3 py-1.5 text-xs text-muted hover:text-ink sm:flex"
            aria-label="Open command palette (Ctrl+K)"
          >
            <Command size={13} />
            <span>K</span>
          </button>
          <ThemeToggle className="hidden sm:inline-flex" />
          {profile?.resumeUrl ? (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-indigo px-4 py-2 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 md:inline-flex"
            >
              <Download size={14} /> Resume
            </a>
          ) : (
            <span className="hidden items-center gap-1.5 rounded-full card-border px-4 py-2 text-sm text-muted opacity-60 md:inline-flex">
              <Download size={14} /> Resume
            </span>
          )}
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full card-border md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <div
        className={`mx-4 overflow-hidden rounded-2xl card-border bg-surface/95 backdrop-blur-xl transition-[max-height] duration-300 md:hidden ${
          open ? "mt-2 max-h-[30rem]" : "max-h-0 border-0"
        }`}
      >
        <div className="flex flex-col gap-1 p-3">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="min-h-[44px] rounded-xl px-3 py-2.5 text-left text-sm text-muted hover:bg-raised hover:text-ink"
            >
              {link.label}
            </button>
          ))}
          {profile?.resumeUrl && (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="min-h-[44px] rounded-xl px-3 py-2.5 text-left text-sm text-indigo hover:bg-raised"
            >
              Download resume
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
