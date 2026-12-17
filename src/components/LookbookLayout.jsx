import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router";
import projects from "../data/projects";
import LinkArrow from "./LinkArrow";
import "./LookbookLayout.css";

const SITE_NAME = "Martin Hammerum Ærensgaard";
const DEFAULT_DESCRIPTION =
  "Portfolio for Martin Hammerum Ærensgaard — multimediedesign, UX/UI og frontend-udvikling fra Aarhus.";

function getPageMeta(pathname) {
  if (pathname === "/") {
    return {
      title: `${SITE_NAME} — Portfolio`,
      description: DEFAULT_DESCRIPTION,
    };
  }
  if (pathname === "/about") {
    return {
      title: `Om mig — ${SITE_NAME}`,
      description:
        "Jeg er Martin, en 24-årig multimediedesign-studerende fra Aarhus med hænderne i både design og programmering.",
    };
  }
  if (pathname.startsWith("/projects/")) {
    const slug = pathname.slice("/projects/".length);
    const project = projects.find((item) => item.slug === slug);
    if (project) {
      return {
        title: `${project.title} — ${SITE_NAME}`,
        description: project.summary,
      };
    }
  }
  return {
    title: `Siden blev ikke fundet — ${SITE_NAME}`,
    description: DEFAULT_DESCRIPTION,
  };
}

export default function LookbookLayout() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    const { title, description } = getPageMeta(pathname);
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", description);
    }
  }, [pathname]);

  return (
    <div className="lookbook" id="top">
      <a className="skip-link" href="#main-content">
        Spring til indhold
      </a>
      <header className="lookbook-header">
        <nav className="lookbook-nav" aria-label="Primær navigation">
          {isHome ? (
            <Link className="nav-about" to="/about">Om mig</Link>
          ) : (
            <Link className="nav-back" to="/">
              <LinkArrow />
              Forside
            </Link>
          )}
        </nav>
      </header>
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  );
}
