import { Navigate, Outlet, Route, Routes, useLocation } from "react-router";
import { useEffect, useState } from "react";
import LookbookLayout from "./components/LookbookLayout";
import Navbar from "./components/Navbar";
import AboutPage from "./pages/AboutPage";
import AppleInsightsPage from "./pages/AppleInsightsPage";
import HomePage from "./pages/HomePage";
import LaRougePage from "./pages/LaRougePage";
import NotFoundPage from "./pages/NotFoundPage";
import ProjectPage from "./pages/ProjectPage";
import { ReactLenis, useLenis } from "/utils/lenis";

function App() {
  const [listView, setListView] = useState(false);
  const location = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (location.pathname === "/" && ["#projekter", "#kontakt"].includes(location.hash)) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        if (lenis) {
          // The previous page may have been shorter than the anchor's offset.
          lenis.resize();
          lenis.scrollTo(target, { immediate: true });
        } else {
          target.scrollIntoView({ behavior: "instant" });
        }
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    lenis?.scrollTo(0, { immediate: true });
  }, [location.key, location.pathname, location.hash, lenis]);

  return (
    <ReactLenis root>
      <Routes>
        <Route element={<LookbookLayout />}>
          <Route
            path="/"
            element={<HomePage listView={listView} setListView={setListView} />}
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects/apple-insights" element={<AppleInsightsPage />} />
          <Route path="/projects/la-rouge-doccasion" element={<LaRougePage />} />
        </Route>
        <Route path="/projects" element={<Navigate to="/#projekter" replace />} />
        <Route path="/contact" element={<Navigate to="/#kontakt" replace />} />
        <Route element={<><Navbar /><main><Outlet /></main></>}>
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </ReactLenis>
  );
}

export default App;
