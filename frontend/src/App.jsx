import { useEffect, useState, useCallback } from "react";
import { Routes, Route } from "react-router-dom";
import Loader from "./components/Loader";
import CustomCursor from "./components/CustomCursor";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import CommandPalette from "./components/CommandPalette";
import Home from "./pages/Home";
import ProjectCaseStudy from "./pages/ProjectCaseStudy";
import NotFound from "./pages/NotFound";
import ServerError from "./pages/ServerError";
import AdminLogin from "./pages/admin/Login";
import AdminLayout from "./pages/admin/AdminLayout";
import ProtectedRoute from "./pages/admin/ProtectedRoute";
import { api } from "./lib/api";
import { fallbackProfile } from "./data/fallbackData";

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [profile, setProfile] = useState(fallbackProfile);

  useEffect(() => {
    api
      .get("/profile")
      .then(({ data }) => setProfile(data.profile))
      .catch(() => {});
  }, []);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
      if (e.key === "Escape") setPaletteOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <Loader />
      <CustomCursor />
      <ScrollProgress />
      <CommandPalette open={paletteOpen} onClose={closePalette} profile={profile} />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar onOpenPalette={openPalette} profile={profile} />
              <Home profile={profile} />
            </>
          }
        />
        <Route
          path="/projects/:slug"
          element={
            <>
              <Navbar onOpenPalette={openPalette} profile={profile} />
              <ProjectCaseStudy />
            </>
          }
        />
        <Route path="/admin" element={<AdminLogin />} />
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        />
        <Route path="/500" element={<ServerError />} />
        <Route
          path="*"
          element={
            <>
              <Navbar onOpenPalette={openPalette} profile={profile} />
              <NotFound />
            </>
          }
        />
      </Routes>
    </>
  );
}
