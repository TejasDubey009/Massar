import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CompareBar } from "@/components/shared/CompareBar";
import { CursorGlow } from "@/components/shared/CursorGlow";
import { CommandPalette } from "@/components/shared/CommandPalette";
import HomePage from "@/pages/HomePage";
import UniversitiesPage from "@/pages/UniversitiesPage";
import UniversityDetailPage from "@/pages/UniversityDetailPage";
import SchoolsPage from "@/pages/SchoolsPage";
import SchoolDetailPage from "@/pages/SchoolDetailPage";
import ProgramsPage from "@/pages/ProgramsPage";
import ProgramDetailPage from "@/pages/ProgramDetailPage";
import ExplorePage from "@/pages/ExplorePage";
import PerksPage from "@/pages/PerksPage";
import ComparePage from "@/pages/ComparePage";
import SavedPage from "@/pages/SavedPage";
import MajlisPage from "@/pages/MajlisPage";
import NotFoundPage from "@/pages/NotFoundPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <CursorGlow />
      <CommandPalette />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/universities" element={<UniversitiesPage />} />
          <Route path="/universities/:slug" element={<UniversityDetailPage />} />
          <Route path="/schools" element={<SchoolsPage />} />
          <Route path="/schools/:slug" element={<SchoolDetailPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/programs/:slug" element={<ProgramDetailPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/perks" element={<PerksPage />} />
          <Route path="/majlis" element={<MajlisPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/saved" element={<SavedPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <CompareBar />
    </div>
  );
}
