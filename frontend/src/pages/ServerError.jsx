import { Link } from "react-router-dom";
import { Home, FolderGit2 } from "lucide-react";

export default function ServerError() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="font-mono text-sm text-indigo">500</p>
      <h1 className="font-display text-3xl font-semibold sm:text-4xl">Something went wrong</h1>
      <p className="max-w-sm text-sm text-muted">
        An unexpected error occurred. Please try again in a moment.
      </p>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-indigo px-5 py-2.5 text-sm font-medium text-white"
        >
          <Home size={14} /> Go Home
        </Link>
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 rounded-full card-border px-5 py-2.5 text-sm text-ink hover:border-indigo"
        >
          <FolderGit2 size={14} /> View Projects
        </Link>
      </div>
    </div>
  );
}
