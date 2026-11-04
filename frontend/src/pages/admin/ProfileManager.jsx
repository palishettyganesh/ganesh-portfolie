import { useEffect, useState } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import { api } from "../../lib/api";

export default function ProfileManager() {
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/profile").then(({ data }) => setForm(data.profile));
  }, []);

  if (!form) return <p className="text-sm text-muted">Loading…</p>;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSocialChange = (e) => {
    setForm((f) => ({ ...f, social: { ...f.social, [e.target.name]: e.target.value } }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSaved(false);
    try {
      const { data } = await api.put("/profile", form);
      setForm(data.profile);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      setError(err.message || "Could not save profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold">Profile</h1>
      <p className="mt-1 text-sm text-muted">Everything shown in the hero, footer, and contact section.</p>

      <form onSubmit={handleSubmit} className="mt-8 max-w-2xl space-y-5">
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted">Name</span>
          <input name="name" value={form.name} onChange={handleChange} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted">Headline</span>
          <input name="headline" value={form.headline} onChange={handleChange} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted">Hero title</span>
          <input name="heroTitle" value={form.heroTitle} onChange={handleChange} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted">Hero subtitle</span>
          <textarea rows={2} name="heroSubtitle" value={form.heroSubtitle} onChange={handleChange} className="w-full resize-none rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted">Bio</span>
          <textarea rows={4} name="bio" value={form.bio} onChange={handleChange} className="w-full resize-none rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
        </label>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm">
            <span className="mb-1.5 block text-muted">University</span>
            <input name="university" value={form.university} onChange={handleChange} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
          </label>
          <label className="text-sm">
            <span className="mb-1.5 block text-muted">Phone</span>
            <input name="phone" value={form.phone} onChange={handleChange} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
          </label>
          <label className="text-sm">
            <span className="mb-1.5 block text-muted">Email</span>
            <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
          </label>
          <label className="text-sm">
            <span className="mb-1.5 block text-muted">Availability text</span>
            <input name="availability" value={form.availability} onChange={handleChange} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
          </label>
        </div>

        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="isAvailable" checked={form.isAvailable} onChange={handleChange} className="h-4 w-4 rounded accent-indigo" />
          Show availability indicator
        </label>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm">
            <span className="mb-1.5 block text-muted">GitHub URL</span>
            <input name="github" value={form.social?.github || ""} onChange={handleSocialChange} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
          </label>
          <label className="text-sm">
            <span className="mb-1.5 block text-muted">LinkedIn URL</span>
            <input name="linkedin" value={form.social?.linkedin || ""} onChange={handleSocialChange} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
          </label>
        </div>

        <label className="block text-sm">
          <span className="mb-1.5 block text-muted">Resume URL (upload via Media Library, paste link here)</span>
          <input name="resumeUrl" value={form.resumeUrl} onChange={handleChange} className="w-full rounded-xl card-border bg-raised px-3.5 py-2.5 focus:border-indigo focus:outline-none" />
        </label>

        {error && <p className="text-sm text-red-400">{error}</p>}

        <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-full bg-indigo px-5 py-2.5 text-sm font-medium text-white disabled:opacity-60">
          {saving ? <Loader2 size={14} className="animate-spin" /> : saved ? <CheckCircle2 size={14} /> : null}
          {saved ? "Saved" : "Save changes"}
        </button>
      </form>
    </div>
  );
}
