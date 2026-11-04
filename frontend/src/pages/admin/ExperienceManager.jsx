import { useEffect, useState } from "react";
import { Plus, Trash2, Pencil, X } from "lucide-react";
import { api } from "../../lib/api";

const TYPES = ["Education", "Milestone", "Project", "Leadership", "Certification", "Achievement"];
const EMPTY = { type: "Milestone", title: "", organization: "", description: "", startDate: "", endDate: "", isOngoing: false };

export default function ExperienceManager() {
  const [entries, setEntries] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const load = () => api.get("/experience").then(({ data }) => setEntries(data.experience));
  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing("new"); setForm(EMPTY); };
  const openEdit = (entry) => {
    setEditing(entry._id);
    setForm({
      ...EMPTY,
      ...entry,
      startDate: entry.startDate ? entry.startDate.slice(0, 10) : "",
      endDate: entry.endDate ? entry.endDate.slice(0, 10) : "",
    });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing === "new") await api.post("/experience", form);
    else await api.put(`/experience/${editing}`, form);
    setEditing(null);
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this entry?")) return;
    await api.delete(`/experience/${id}`);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold">Experience</h1>
          <p className="mt-1 text-sm text-muted">Education, milestones, leadership, and achievements.</p>
        </div>
        <button onClick={openCreate} className="inline-flex items-center gap-2 rounded-full bg-indigo px-4 py-2 text-sm font-medium text-white">
          <Plus size={15} /> Add entry
        </button>
      </div>

      <div className="mt-8 space-y-3">
        {entries.map((entry) => (
          <div key={entry._id} className="flex items-center justify-between rounded-2xl card-border bg-surface p-5">
            <div>
              <p className="font-mono text-xs text-cyan">{entry.type}</p>
              <p className="font-display text-base font-medium">{entry.title}</p>
              {entry.organization && <p className="text-sm text-muted">{entry.organization}</p>}
            </div>
            <div className="flex gap-2">
              <button onClick={() => openEdit(entry)} className="text-muted hover:text-indigo"><Pencil size={15} /></button>
              <button onClick={() => handleDelete(entry._id)} className="text-muted hover:text-red-400"><Trash2 size={15} /></button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-6 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="my-8 w-full max-w-lg rounded-2xl card-border bg-surface p-7">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-lg font-medium">{editing === "new" ? "Add entry" : "Edit entry"}</h2>
              <button type="button" onClick={() => setEditing(null)} className="text-muted"><X size={18} /></button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm">
                <span className="mb-1.5 block text-muted">Type</span>
                <select name="type" value={form.type} onChange={handleChange} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none">
                  {TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
              <label className="text-sm">
                <span className="mb-1.5 block text-muted">Organization</span>
                <input name="organization" value={form.organization} onChange={handleChange} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
              </label>
              <label className="text-sm sm:col-span-2">
                <span className="mb-1.5 block text-muted">Title</span>
                <input required name="title" value={form.title} onChange={handleChange} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
              </label>
              <label className="text-sm sm:col-span-2">
                <span className="mb-1.5 block text-muted">Description</span>
                <textarea rows={3} name="description" value={form.description} onChange={handleChange} className="w-full resize-none rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
              </label>
              <label className="text-sm">
                <span className="mb-1.5 block text-muted">Start date</span>
                <input type="date" name="startDate" value={form.startDate} onChange={handleChange} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
              </label>
              <label className="text-sm">
                <span className="mb-1.5 block text-muted">End date</span>
                <input type="date" name="endDate" value={form.endDate} onChange={handleChange} disabled={form.isOngoing} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none disabled:opacity-50" />
              </label>
              <label className="flex items-center gap-2 text-sm sm:col-span-2">
                <input type="checkbox" name="isOngoing" checked={form.isOngoing} onChange={handleChange} className="h-4 w-4 rounded accent-indigo" />
                Ongoing
              </label>
            </div>
            <button type="submit" className="mt-6 w-full rounded-full bg-indigo px-5 py-2.5 text-sm font-medium text-white">Save</button>
          </form>
        </div>
      )}
    </div>
  );
}
