import { NavLink, Route, Routes, Navigate } from "react-router-dom";
import {
  LayoutDashboard, FolderGit2, Inbox, Layers, User, Clock, Image, LogOut,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import Overview from "./Overview";
import ProjectsManager from "./ProjectsManager";
import MessagesInbox from "./MessagesInbox";
import SkillsManager from "./SkillsManager";
import ProfileManager from "./ProfileManager";
import ExperienceManager from "./ExperienceManager";
import MediaLibrary from "./MediaLibrary";

const links = [
  { to: "dashboard", label: "Overview", icon: LayoutDashboard },
  { to: "projects", label: "Projects", icon: FolderGit2 },
  { to: "messages", label: "Messages", icon: Inbox },
  { to: "skills", label: "Skills", icon: Layers },
  { to: "experience", label: "Experience", icon: Clock },
  { to: "media", label: "Media", icon: Image },
  { to: "profile", label: "Profile", icon: User },
];

export default function AdminLayout() {
  const { admin, logout } = useAuth();

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-border p-5 sm:flex">
        <div className="mb-8 flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface font-display text-sm font-semibold text-indigo">
            GP
          </span>
          <div>
            <p className="text-sm font-medium">Admin Portal</p>
            <p className="text-xs text-muted">{admin?.name}</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                  isActive ? "bg-indigo-soft text-indigo" : "text-muted hover:bg-raised hover:text-ink"
                }`
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={logout}
          className="mt-6 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted hover:bg-raised hover:text-ink"
        >
          <LogOut size={16} /> Log out
        </button>
      </aside>

      <main className="flex-1 p-6 sm:p-10">
        <Routes>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Overview />} />
          <Route path="projects" element={<ProjectsManager />} />
          <Route path="messages" element={<MessagesInbox />} />
          <Route path="skills" element={<SkillsManager />} />
          <Route path="experience" element={<ExperienceManager />} />
          <Route path="media" element={<MediaLibrary />} />
          <Route path="profile" element={<ProfileManager />} />
        </Routes>
      </main>
    </div>
  );
}
