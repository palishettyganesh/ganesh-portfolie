import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Loader2, Star, Upload } from "lucide-react";
import { api } from "../../lib/api";

const CATEGORIES = ["Full Stack", "Frontend", "Backend", "Android", "Cloud"];
const EMPTY = {
  title: "", subtitle: "", description: "", category: "Full Stack",
  technologies: "", githubUrl: "", liveUrl: "", role: "", challenge: "",
  solution: "", results: "", developmentProcess: "", challenges: "",
  lessonsLearned: "", featured: false, status: "published",
  thumbnail: "", gallery: "", videoDemo: "",
};

export default function ProjectsManager() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // project object or null
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    api.get("/projects/admin").then(({ data }) => setProjects(data.projects)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const openCreate = () => {
    setEditing("new");
    setForm(EMPTY);
    setError("");
  };

  const openEdit = (project) => {
    setEditing(project._id);
    setForm({
      ...EMPTY,
      ...project,
      technologies: (project.technologies || []).join(", "),
      thumbnail: project.thumbnail?.url || "",
      gallery: (project.gallery || []).map((g) => g.url).join(", "),
      videoDemo: project.videoDemo?.url || "",
    });
    setError("");
  };

  const closeForm = () => setEditing(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const { data } = await api.post("/media/upload", fd);
      if (data?.media?.url) {
        setForm((f) => ({ ...f, thumbnail: data.media.url }));
      }
    } catch (err) {
      setError(err.message || "Upload failed.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload = {
        ...form,
        technologies: form.technologies.split(",").map((t) => t.trim()).filter(Boolean),
        thumbnail: form.thumbnail ? { url: form.thumbnail } : undefined,
        gallery: form.gallery ? form.gallery.split(",").map((u) => ({ url: u.trim() })).filter((g) => g.url) : [],
        videoDemo: form.videoDemo ? { url: form.videoDemo } : undefined,
      };
      if (editing === "new") {
        await api.post("/projects", payload);
      } else {
        await api.put(`/projects/${editing}`, payload);
      }
      closeForm();
      load();
    } catch (err) {
      setError(err.message || "Could not save project.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this project? This cannot be undone.")) return;
    await api.delete(`/projects/${id}`);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold">Projects</h1>
          <p className="mt-1 text-sm text-muted">Create, edit, and publish case studies.</p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-indigo px-4 py-2 text-sm font-medium text-white"
        >
          <Plus size={15} /> New project
        </button>
      </div>

      {loading ? (
        <p className="mt-8 text-sm text-muted">Loading…</p>
      ) : projects.length === 0 ? (
        <p className="mt-8 text-sm text-muted">No projects yet. Add your first one.</p>
      ) : (
        <div className="mt-8 overflow-hidden rounded-2xl card-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p._id} className="border-t border-border">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {p.featured && <Star size={13} className="text-indigo" fill="currentColor" />}
                      {p.title}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted">{p.category}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs ${p.status === "published" ? "bg-emerald-400/10 text-emerald-400" : "bg-raised text-muted"}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => openEdit(p)} className="mr-2 text-muted hover:text-indigo">
                      <Pencil size={15} />
                    </button>
                    <button onClick={() => handleDelete(p._id)} className="text-muted hover:text-red-400">
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-6 backdrop-blur-sm">
          <form
            onSubmit={handleSubmit}
            className="my-8 w-full max-w-2xl rounded-2xl card-border bg-surface p-7"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-lg font-medium">
                {editing === "new" ? "New project" : "Edit project"}
              </h2>
              <button type="button" onClick={closeForm} className="text-muted hover:text-ink">
                <X size={18} />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm sm:col-span-2">
                <span className="mb-1.5 block text-muted">Title</span>
                <input required name="title" value={form.title} onChange={handleChange} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
              </label>
              <label className="text-sm sm:col-span-2">
                <span className="mb-1.5 block text-muted">Subtitle</span>
                <input name="subtitle" value={form.subtitle} onChange={handleChange} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
              </label>
              <label className="text-sm sm:col-span-2">
                <span className="mb-1.5 block text-muted">Description</span>
                <textarea required rows={3} name="description" value={form.description} onChange={handleChange} className="w-full resize-none rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
              </label>
              <label className="text-sm">
                <span className="mb-1.5 block text-muted">Category</span>
                <select name="category" value={form.category} onChange={handleChange} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none">
                  {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </label>
              <label className="text-sm">
                <span className="mb-1.5 block text-muted">Technologies (comma separated)</span>
                <input name="technologies" value={form.technologies} onChange={handleChange} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
              </label>
              <label className="text-sm">
                <span className="mb-1.5 block text-muted">GitHub URL</span>
                <input name="githubUrl" value={form.githubUrl} onChange={handleChange} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
              </label>
              <label className="text-sm">
                <span className="mb-1.5 block text-muted">Live demo URL</span>
                <input name="liveUrl" value={form.liveUrl} onChange={handleChange} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
              </label>
              <label className="text-sm sm:col-span-2">
                <span className="mb-1.5 block text-muted">Thumbnail image</span>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <input
                    name="thumbnail"
                    value={form.thumbnail}
                    onChange={handleChange}
                    placeholder="https://... or upload a file"
                    className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-full card-border px-4 py-2 text-sm text-muted hover:border-indigo hover:text-ink">
                    <Upload size={14} /> {uploading ? "Uploading..." : "Upload"}
                    <input type="file" accept="image/*" className="hidden" onChange={handleUpload} disabled={uploading} />
                  </label>
                </div>
                {form.thumbnail && (
                  <img
                    src={form.thumbnail}
                    alt="Thumbnail preview"
                    className="mt-3 h-32 w-full rounded-xl card-border object-cover sm:w-48"
                  />
                )}
              </label>
              <label className="text-sm sm:col-span-2">
                <span className="mb-1.5 block text-muted">Gallery image URLs (comma separated)</span>
                <input name="gallery" value={form.gallery} onChange={handleChange} placeholder="https://..., https://..." className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
              </label>
              <label className="text-sm">
                <span className="mb-1.5 block text-muted">Video demo URL</span>
                <input name="videoDemo" value={form.videoDemo} onChange={handleChange} placeholder="https://..." className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
              </label>
              <label className="text-sm">
                <span className="mb-1.5 block text-muted">Your role</span>
                <input name="role" value={form.role} onChange={handleChange} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
              </label>
              <label className="text-sm">
                <span className="mb-1.5 block text-muted">Status</span>
                <select name="status" value={form.status} onChange={handleChange} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none">
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </label>

              {["challenge", "solution", "results", "developmentProcess", "challenges", "lessonsLearned"].map((field) => (
                <label key={field} className="text-sm sm:col-span-2">
                  <span className="mb-1.5 block text-muted capitalize">{field.replace(/([A-Z])/g, " $1")}</span>
                  <textarea rows={2} name={field} value={form[field]} onChange={handleChange} className="w-full resize-none rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
                </label>
              ))}

              <label className="flex items-center gap-2 text-sm sm:col-span-2">
                <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} className="h-4 w-4 rounded accent-indigo" />
                Featured project
              </label>
            </div>

            {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={closeForm} className="rounded-full card-border px-4 py-2 text-sm text-muted">
                Cancel
              </button>
              <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-full bg-indigo px-5 py-2 text-sm font-medium text-white disabled:opacity-60">
                {saving && <Loader2 size={14} className="animate-spin" />}
                Save project
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
