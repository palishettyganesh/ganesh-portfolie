import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { navLinks } from "../data/fallbackData";

export default function Footer({ profile }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-14">
      <div className="mx-auto max-w-content px-6">
        <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface font-display text-sm font-semibold text-indigo">
                GP
              </span>
              <div>
                <p className="font-display text-sm font-medium">{profile?.name || "Ganesh Palisetty"}</p>
                <p className="text-xs text-muted">Full-Stack Developer · Android Developer · Cloud Engineer</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:flex sm:gap-10">
            <div className="flex flex-col gap-2">
              {navLinks.slice(0, 4).map((l) => (
                <a key={l.href} href={l.href} className="text-muted hover:text-ink">
                  {l.label}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              {profile?.resumeUrl && (
                <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="text-muted hover:text-ink">
                  Resume
                </a>
              )}
              {profile?.social?.github && (
                <a href={profile.social.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-muted hover:text-ink">
                  <Github size={13} /> GitHub
                </a>
              )}
              {profile?.social?.linkedin && (
                <a href={profile.social.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-muted hover:text-ink">
                  <Linkedin size={13} /> LinkedIn
                </a>
              )}
              {profile?.email && (
                <a href={`mailto:${profile.email}`} className="flex items-center gap-1.5 text-muted hover:text-ink">
                  <Mail size={13} /> Email
                </a>
              )}
              {profile?.phone && (
                <a href={`tel:${profile.phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-1.5 text-muted hover:text-ink">
                  <Phone size={13} /> Phone
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-xs text-muted">
          © {year} {profile?.name || "Ganesh Palisetty"}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
