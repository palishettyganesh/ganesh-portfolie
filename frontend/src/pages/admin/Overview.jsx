import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FolderGit2, Inbox, Layers, Clock, Plus, Mail } from "lucide-react";
import { api } from "../../lib/api";

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl card-border bg-surface p-6">
      <Icon size={18} className="mb-4 text-indigo" />
      <p className="font-display text-2xl font-semibold">{value}</p>
      <p className="mt-1 text-sm text-muted">{label}</p>
    </div>
  );
}

export default function Overview() {
  const [stats, setStats] = useState({ projects: 0, featured: 0, messages: 0, unread: 0, skills: 0, experience: 0 });

  useEffect(() => {
    Promise.allSettled([
      api.get("/projects/admin"),
      api.get("/messages"),
      api.get("/skills"),
      api.get("/experience"),
    ]).then(([projRes, msgRes, skillRes, expRes]) => {
      const projects = projRes.status === "fulfilled" ? projRes.value.data.projects : [];
      const messages = msgRes.status === "fulfilled" ? msgRes.value.data.messages : [];
      const skills = skillRes.status === "fulfilled" ? skillRes.value.data.skills : [];
      const experience = expRes.status === "fulfilled" ? expRes.value.data.experience : [];
      setStats({
        projects: projects.length,
        featured: projects.filter((p) => p.featured).length,
        messages: messages.length,
        unread: messages.filter((m) => !m.isRead).length,
        skills: skills.length,
        experience: experience.length,
      });
    });
  }, []);

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold">Dashboard</h1>
      <p className="mt-1 text-sm text-muted">A quick look at everything on the portfolio.</p>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/admin/projects" className="inline-flex items-center gap-2 rounded-full bg-indigo px-4 py-2 text-sm font-medium text-white">
          <Plus size={14} /> Add project
        </Link>
        <Link to="/admin/messages" className="inline-flex items-center gap-2 rounded-full card-border px-4 py-2 text-sm text-ink hover:border-indigo">
          <Mail size={14} /> View messages
        </Link>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={FolderGit2} label={`${stats.featured} featured`} value={stats.projects} />
        <StatCard icon={Inbox} label={`${stats.unread} unread`} value={stats.messages} />
        <StatCard icon={Layers} label="Skills listed" value={stats.skills} />
        <StatCard icon={Clock} label="Experience entries" value={stats.experience} />
      </div>
    </div>
  );
}
