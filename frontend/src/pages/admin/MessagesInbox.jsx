import { useEffect, useState } from "react";
import { Search, Trash2, Mail, MailOpen } from "lucide-react";
import { api } from "../../lib/api";

export default function MessagesInbox() {
  const [messages, setMessages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api.get("/messages").then(({ data }) => setMessages(data.messages)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const filtered = messages.filter((m) => {
    const matchesFilter = filter === "all" || (filter === "unread" ? !m.isRead : m.isRead);
    const matchesSearch =
      !search ||
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase()) ||
      m.message.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const openMessage = async (m) => {
    setSelected(m);
    if (!m.isRead) {
      await api.put(`/messages/${m._id}/read`, { isRead: true });
      setMessages((prev) => prev.map((x) => (x._id === m._id ? { ...x, isRead: true } : x)));
    }
  };

  const toggleRead = async (m) => {
    await api.put(`/messages/${m._id}/read`, { isRead: !m.isRead });
    setMessages((prev) => prev.map((x) => (x._id === m._id ? { ...x, isRead: !x.isRead } : x)));
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this message?")) return;
    await api.delete(`/messages/${id}`);
    setSelected(null);
    load();
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold">Messages</h1>
      <p className="mt-1 text-sm text-muted">Everything submitted through the contact form.</p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2">
          {["all", "unread", "read"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-3.5 py-1.5 text-xs capitalize ${filter === f ? "bg-indigo text-white" : "card-border text-muted"}`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search messages..."
            className="w-full rounded-full card-border bg-surface py-2 pl-8 pr-4 text-sm focus:border-indigo focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_1.3fr]">
        <div className="max-h-[32rem] space-y-2 overflow-y-auto rounded-2xl card-border p-2">
          {loading ? (
            <p className="p-4 text-sm text-muted">Loading…</p>
          ) : filtered.length === 0 ? (
            <p className="p-4 text-sm text-muted">No messages.</p>
          ) : (
            filtered.map((m) => (
              <button
                key={m._id}
                onClick={() => openMessage(m)}
                className={`flex w-full flex-col gap-1 rounded-xl px-3 py-2.5 text-left text-sm ${selected?._id === m._id ? "bg-indigo-soft" : "hover:bg-raised"}`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-medium ${!m.isRead ? "text-ink" : "text-muted"}`}>{m.name}</span>
                  {!m.isRead && <span className="h-2 w-2 rounded-full bg-indigo" />}
                </div>
                <span className="truncate text-xs text-muted">{m.subject || m.message}</span>
              </button>
            ))
          )}
        </div>

        <div className="rounded-2xl card-border p-6">
          {selected ? (
            <div>
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <p className="font-display text-lg font-medium">{selected.name}</p>
                  <a href={`mailto:${selected.email}`} className="text-sm text-indigo">{selected.email}</a>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => toggleRead(selected)} className="text-muted hover:text-indigo" title="Toggle read">
                    {selected.isRead ? <Mail size={16} /> : <MailOpen size={16} />}
                  </button>
                  <button onClick={() => handleDelete(selected._id)} className="text-muted hover:text-red-400">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              {selected.subject && <p className="mb-2 text-sm font-medium">{selected.subject}</p>}
              {(selected.projectType || selected.timeline) && (
                <p className="mb-3 text-xs text-muted">
                  {selected.projectType && `Project type: ${selected.projectType}`}
                  {selected.projectType && selected.timeline && " · "}
                  {selected.timeline && `Timeline: ${selected.timeline}`}
                </p>
              )}
              <p className="whitespace-pre-wrap text-sm text-muted">{selected.message}</p>
              <p className="mt-4 text-xs text-muted">{new Date(selected.createdAt).toLocaleString()}</p>
            </div>
          ) : (
            <p className="text-sm text-muted">Select a message to read it.</p>
          )}
        </div>
      </div>
    </div>
  );
}
