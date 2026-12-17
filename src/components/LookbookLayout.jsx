import { Link, Outlet, useLocation } from "react-router";
import LinkArrow from "./LinkArrow";
import "./LookbookLayout.css";

export default function LookbookLayout() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <div className="lookbook" id="top">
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
      <main>
        <Outlet />
      </main>
    </div>
  );
}
