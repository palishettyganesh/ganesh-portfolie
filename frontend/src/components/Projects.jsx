import { useEffect, useMemo, useState } from "react";
import { Search, FolderX } from "lucide-react";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import { api } from "../lib/api";

const CATEGORIES = ["All", "Full Stack", "Frontend", "Backend", "Android", "Cloud"];

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    let active = true;
    api
      .get("/projects")
      .then(({ data }) => active && setProjects(data.projects || []))
      .catch(() => active && setProjects([]))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchCategory = category === "All" || p.category === category;
      const matchSearch =
        !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        (p.technologies || []).some((t) => t.toLowerCase().includes(search.toLowerCase()));
      return matchCategory && matchSearch;
    });
  }, [projects, category, search]);

  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="mx-auto max-w-content px-6">
        <SectionHeading
          label="Projects"
          title="Featured work"
          description="Real projects, presented as engineering case studies rather than screenshots."
        />

        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                  category === cat ? "bg-indigo text-white" : "card-border text-muted hover:text-ink"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects or tech..."
              className="w-full rounded-full card-border bg-surface py-2 pl-9 pr-4 text-sm text-ink placeholder:text-muted focus:border-indigo focus:outline-none"
            />
          </div>
        </div>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-80 animate-pulse rounded-2xl bg-surface" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-2xl card-border bg-surface py-20 text-center">
            <FolderX size={28} className="text-muted" />
            <p className="max-w-sm text-sm text-muted">
              {projects.length === 0
                ? "Projects will appear here once they're added through the Admin Portal."
                : "No projects match this filter yet."}
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, i) => (
              <ProjectCard key={project._id} project={project} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
