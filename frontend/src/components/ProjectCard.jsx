import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.05 }}
      className="group relative overflow-hidden rounded-2xl card-border bg-surface"
    >
      <Link to={`/projects/${project.slug}`} data-cursor="view" className="block">
        <div className="relative aspect-[16/10] overflow-hidden bg-raised">
          {project.thumbnail?.url ? (
            <img
              src={project.thumbnail.url}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-mono text-xs text-muted">
              {project.category}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>

        <div className="p-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wide text-cyan">
              {project.category}
            </span>
            {project.featured && (
              <span className="rounded-full bg-indigo-soft px-2 py-0.5 text-[10px] text-indigo">
                Featured
              </span>
            )}
          </div>
          <h3 className="font-display text-xl font-medium">{project.title}</h3>
          {project.subtitle && (
            <p className="mt-1.5 text-sm text-muted">{project.subtitle}</p>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            {(project.technologies || []).slice(0, 4).map((tech) => (
              <span key={tech} className="rounded-md bg-raised px-2 py-1 font-mono text-[11px] text-muted">
                {tech}
              </span>
            ))}
          </div>
          <div className="mt-5 inline-flex items-center gap-1.5 text-sm text-indigo">
            View case study
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
