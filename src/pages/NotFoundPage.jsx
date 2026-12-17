import { Link } from "react-router";
import LinkArrow from "../components/LinkArrow";
import "./NotFoundPage.css";

function NotFoundPage() {
  return (
    <section className="not-found" aria-labelledby="not-found-heading">
      <p className="not-found-code" aria-hidden="true">404</p>
      <h1 id="not-found-heading">Siden blev ikke fundet</h1>
      <p className="not-found-copy">
        Linket peger på en side, der ikke længere findes i portfoliet.
      </p>
      <Link className="not-found-link" to="/">
        <LinkArrow />
        Tilbage til forsiden
      </Link>
    </section>
  );
}

export default NotFoundPage;
