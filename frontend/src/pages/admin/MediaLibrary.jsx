import { useEffect, useRef, useState } from "react";
import { Upload, Trash2, Copy, Loader2, ImageOff } from "lucide-react";
import { api } from "../../lib/api";

export default function MediaLibrary() {
  const [media, setMedia] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef(null);

  const load = () => api.get("/media").then(({ data }) => setMedia(data.media)).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      await api.post("/media/upload", formData);
      load();
    } catch (err) {
      setError(err.message || "Upload failed. Check your Cloudinary configuration.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this media file?")) return;
    await api.delete(`/media/${id}`);
    load();
  };

  const copyUrl = (url) => navigator.clipboard.writeText(url);

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold">Media library</h1>
          <p className="mt-1 text-sm text-muted">Images and videos uploaded to Cloudinary.</p>
        </div>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-indigo px-4 py-2 text-sm font-medium text-white">
          {uploading ? <Loader2 size={15} className="animate-spin" /> : <Upload size={15} />}
          Upload
          <input ref={fileRef} type="file" accept="image/*,video/*" onChange={handleUpload} className="hidden" />
        </label>
      </div>

      {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

      {media.length === 0 ? (
        <div className="mt-10 flex flex-col items-center gap-3 rounded-2xl card-border py-16 text-center">
          <ImageOff size={24} className="text-muted" />
          <p className="max-w-xs text-sm text-muted">
            No media yet. Upload an image or video, or configure Cloudinary in your .env file.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {media.map((m) => (
            <div key={m._id} className="group relative overflow-hidden rounded-xl card-border bg-surface">
              {m.type === "video" ? (
                <video src={m.url} className="h-32 w-full object-cover" muted />
              ) : (
                <img src={m.url} alt="" loading="lazy" className="h-32 w-full object-cover" />
              )}
              <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/60 opacity-0 transition-opacity group-hover:opacity-100">
                <button onClick={() => copyUrl(m.url)} className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20" title="Copy URL">
                  <Copy size={14} />
                </button>
                <button onClick={() => handleDelete(m._id)} className="rounded-full bg-white/10 p-2 text-white hover:bg-red-500/60" title="Delete">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
