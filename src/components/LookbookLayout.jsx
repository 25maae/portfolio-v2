import { Link, NavLink, Outlet } from "react-router";
import LinkArrow from "./LinkArrow";
import "./LookbookLayout.css";

export default function LookbookLayout() {
  return (
    <div className="lookbook" id="top">
      <nav className="lookbook-nav" aria-label="Primær navigation">
        <Link className="monogram" to="/" aria-label="Forside">Æ</Link>
        <Link to="/#projekter">Projekter</Link>
        <NavLink to="/about">Om mig</NavLink>
        <Link to="/#kontakt">Kontakt <LinkArrow /></Link>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
