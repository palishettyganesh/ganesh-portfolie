import { useEffect, useState } from "react";
import { Plus, Trash2, Pencil, X } from "lucide-react";
import { api } from "../../lib/api";

const CATEGORIES = ["Frontend", "Backend", "Database", "Cloud", "Mobile", "Tools", "Professional"];
const EMPTY = { name: "", category: "Frontend", description: "" };

export default function SkillsManager() {
  const [skills, setSkills] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const load = () => api.get("/skills").then(({ data }) => setSkills(data.skills));
  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing("new"); setForm(EMPTY); };
  const openEdit = (s) => { setEditing(s._id); setForm({ name: s.name, category: s.category, description: s.description || "" }); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing === "new") await api.post("/skills", form);
    else await api.put(`/skills/${editing}`, form);
    setEditing(null);
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this skill?")) return;
    await api.delete(`/skills/${id}`);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold">Skills</h1>
          <p className="mt-1 text-sm text-muted">Manage the skills shown across the site.</p>
        </div>
        <button onClick={openCreate} className="inline-flex items-center gap-2 rounded-full bg-indigo px-4 py-2 text-sm font-medium text-white">
          <Plus size={15} /> Add skill
        </button>
      </div>

      <div className="mt-8 space-y-8">
        {CATEGORIES.map((cat) => {
          const items = skills.filter((s) => s.category === cat);
          if (!items.length) return null;
          return (
            <div key={cat}>
              <h2 className="mb-3 font-mono text-xs uppercase tracking-wide text-muted">{cat}</h2>
              <div className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <div key={s._id} className="group flex items-center gap-2 rounded-full card-border bg-surface py-1.5 pl-4 pr-2 text-sm">
                    {s.name}
                    <button onClick={() => openEdit(s)} className="text-muted hover:text-indigo"><Pencil size={12} /></button>
                    <button onClick={() => handleDelete(s._id)} className="text-muted hover:text-red-400"><Trash2 size={12} /></button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="w-full max-w-sm rounded-2xl card-border bg-surface p-7">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-lg font-medium">{editing === "new" ? "Add skill" : "Edit skill"}</h2>
              <button type="button" onClick={() => setEditing(null)} className="text-muted"><X size={18} /></button>
            </div>
            <label className="mb-4 block text-sm">
              <span className="mb-1.5 block text-muted">Name</span>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
            </label>
            <label className="mb-4 block text-sm">
              <span className="mb-1.5 block text-muted">Category</span>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none">
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label className="mb-4 block text-sm">
              <span className="mb-1.5 block text-muted">Description (optional)</span>
              <textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full resize-none rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
            </label>
            <button type="submit" className="w-full rounded-full bg-indigo px-5 py-2.5 text-sm font-medium text-white">Save</button>
          </form>
        </div>
      )}
    </div>
  );
}
