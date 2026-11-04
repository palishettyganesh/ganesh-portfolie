import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Github, ExternalLink } from "lucide-react";
import ArchitectureDiagram from "../components/ArchitectureDiagram";
import Footer from "../components/Footer";
import { api } from "../lib/api";

export default function ProjectCaseStudy() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [status, setStatus] = useState("loading");
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    setStatus("loading");
    api
      .get(`/projects/${slug}`)
      .then(({ data }) => {
        setProject(data.project);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
    api.get("/profile").then(({ data }) => setProfile(data.profile)).catch(() => {});
    api.get("/projects").then(({ data }) => setProjects(data.projects || [])).catch(() => {});
  }, [slug]);

  if (status === "loading") {
    return <div className="min-h-screen" />;
  }

  if (status === "error" || !project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="font-display text-2xl font-semibold">Project not found</p>
        <p className="max-w-sm text-sm text-muted">
          This project may have been removed or its link has changed.
        </p>
        <Link to="/#projects" className="text-sm text-indigo hover:underline">
          Back to projects
        </Link>
      </div>
    );
  }

  return (
    <>
      <article className="pt-32 pb-24">
        <div className="mx-auto max-w-content px-6">
          <Link to="/#projects" className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
            <ArrowLeft size={14} /> Back to projects
          </Link>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="mb-3 font-mono text-xs uppercase tracking-wide text-cyan">{project.category}</p>
            <h1 className="text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {project.title}
            </h1>
            {project.subtitle && <p className="mt-3 max-w-prose text-muted">{project.subtitle}</p>}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full card-border px-4 py-2 text-sm hover:border-indigo">
                  <Github size={14} /> GitHub
                </a>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-indigo px-4 py-2 text-sm text-white">
                  <ExternalLink size={14} /> Live demo
                </a>
              )}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {(project.technologies || []).map((t) => (
                <span key={t} className="rounded-md bg-raised px-2.5 py-1 font-mono text-xs text-muted">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {project.thumbnail?.url && (
            <div className="mt-10 overflow-hidden rounded-2xl card-border">
              <img src={project.thumbnail.url} alt={project.title} className="w-full object-cover" />
            </div>
          )}

          <div className="sticky top-20 z-30 mt-6 -mx-6 overflow-x-auto bg-bg/80 px-6 py-2 backdrop-blur">
            <div className="flex gap-2">
              {[
                project.description && { id: "overview", label: "Overview" },
                project.role && { id: "role", label: "My role" },
                (project.technologies || []).length && { id: "stack", label: "Tech stack" },
                project.challenge && { id: "problem", label: "Problem" },
                project.solution && { id: "solution", label: "Solution" },
                project.architecture?.length && { id: "architecture", label: "Architecture" },
                project.keyFeatures?.length && { id: "features", label: "Key features" },
                (project.results || project.lessonsLearned) && { id: "results", label: "Results" },
                { id: "links", label: "Links" },
              ]
                .filter(Boolean)
                .map((s) => (
                  <button
                    key={s.id}
                    onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth", block: "start" })}
                    className="whitespace-nowrap rounded-full card-border px-3 py-1.5 text-xs text-muted hover:text-ink"
                  >
                    {s.label}
                  </button>
                ))}
            </div>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
            <div className="space-y-10">
              <section id="overview">
                <h2 className="mb-3 font-display text-xl font-medium">Overview</h2>
                <p className="max-w-prose text-sm leading-relaxed text-muted">{project.description}</p>
              </section>

              {project.role && (
                <section id="role">
                  <h2 className="mb-3 font-display text-xl font-medium">My role</h2>
                  <p className="max-w-prose text-sm leading-relaxed text-muted">{project.role}</p>
                </section>
              )}

              {(project.technologies || []).length > 0 && (
                <section id="stack">
                  <h2 className="mb-3 font-display text-xl font-medium">Tech stack</h2>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((t) => (
                      <span key={t} className="rounded-md bg-raised px-2.5 py-1 font-mono text-xs text-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {project.challenge && (
                <section id="problem">
                  <h2 className="mb-3 font-display text-xl font-medium">Problem</h2>
                  <p className="max-w-prose text-sm leading-relaxed text-muted">{project.challenge}</p>
                </section>
              )}

              {project.solution && (
                <section id="solution">
                  <h2 className="mb-3 font-display text-xl font-medium">Solution</h2>
                  <p className="max-w-prose text-sm leading-relaxed text-muted">{project.solution}</p>
                </section>
              )}

              {project.architecture?.length > 0 && (
                <section id="architecture">
                  <h2 className="mb-3 font-display text-xl font-medium">Architecture</h2>
                  <p className="mb-4 max-w-prose text-sm text-muted">
                    How the system is put together. Tap a step to read more.
                  </p>
                  <ArchitectureDiagram steps={project.architecture} />
                </section>
              )}
              {project.keyFeatures?.length > 0 && (
                <section id="features">
                  <h2 className="mb-3 font-display text-xl font-medium">Key features</h2>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-muted">
                    {project.keyFeatures.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </section>
              )}

              {(project.results || project.lessonsLearned || project.challenges || project.developmentProcess) && (
                <section id="results">
                  <h2 className="mb-3 font-display text-xl font-medium">Results & learnings</h2>
                  <div className="space-y-4 text-sm leading-relaxed text-muted">
                    {project.results && <p>{project.results}</p>}
                    {project.lessonsLearned && <p>{project.lessonsLearned}</p>}
                    {project.challenges && <p><strong className="text-ink">Challenges:</strong> {project.challenges}</p>}
                    {project.developmentProcess && <p><strong className="text-ink">Process:</strong> {project.developmentProcess}</p>}
                  </div>
                </section>
              )}

              <section id="links">
                <h2 className="mb-3 font-display text-xl font-medium">Links</h2>
                <div className="flex flex-wrap gap-3">
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full card-border px-4 py-2 text-sm hover:border-indigo">
                      <Github size={14} /> GitHub
                    </a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-indigo px-4 py-2 text-sm text-white">
                      <ExternalLink size={14} /> Live demo
                    </a>
                  )}
                  {!project.githubUrl && !project.liveUrl && (
                    <p className="text-sm text-muted">No links added yet.</p>
                  )}
                </div>
              </section>

              {project.gallery?.length > 0 && (
                <section>
                  <h2 className="mb-4 font-display text-xl font-medium">Screenshots</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {project.gallery.map((item, i) =>
                      item.type === "video" ? (
                        <video key={i} src={item.url} controls className="rounded-xl card-border" />
                      ) : (
                        <img key={i} src={item.url} alt={item.caption || project.title} loading="lazy" className="rounded-xl card-border object-cover" />
                      )
                    )}
                  </div>
                </section>
              )}

              {project.videoDemo?.url && (
                <section>
                  <h2 className="mb-4 font-display text-xl font-medium">Video demo</h2>
                  <video src={project.videoDemo.url} controls className="w-full rounded-xl card-border" />
                </section>
              )}
            </div>
        </div>
      </div>
    </article>
      <div className="mt-12 flex items-center justify-between border-t border-border pt-6">
        <Link to="/#projects" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink">
          <ArrowLeft size={14} /> Back to projects
        </Link>
        {projects.length > 0 && (() => {
          const idx = projects.findIndex((p) => p.slug === slug);
          const next = idx >= 0 ? projects[idx + 1] : null;
          return next ? (
            <button
              onClick={() => navigate(`/projects/${next.slug}`)}
              className="inline-flex items-center gap-1.5 text-sm text-indigo hover:underline"
            >
              Next: {next.title} <ArrowRight size={14} />
            </button>
          ) : null;
        })()}
      </div>

      <Footer profile={profile} />

      {/* Floating back button */}
      <Link
        to="/#projects"
        className="fixed bottom-6 left-6 z-40 inline-flex items-center gap-2 rounded-full bg-indigo px-5 py-3 text-sm font-medium text-white shadow-2xl shadow-indigo/30 ring-2 ring-white/20 transition-transform hover:-translate-y-0.5 hover:shadow-indigo/50"
        aria-label="Back to projects"
      >
        <ArrowLeft size={18} /> Back
      </Link>
    </>
  );
}
