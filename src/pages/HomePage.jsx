import { Link } from "react-router";
import LinkArrow from "../components/LinkArrow";
import ProjectImage from "../components/ProjectImage";
import projects from "../data/projects";
import "./HomePage.css";

function HomePage({ listView, setListView }) {
  return (
    <>
      <section className="cover" aria-label="Introduktion">
        <h1 aria-label="Martin Hammerum Ærensgaard">
          <span>Martin</span>
          <span>Ærensgaard</span>
        </h1>
        <Link className="portrait" to="/about" aria-label="Om Martin Hammerum Ærensgaard">
          <img src="/portrait-lossless.webp" alt="" fetchPriority="high" />
        </Link>
        <p>Design &amp; kode<br />Aarhus, DK</p>
      </section>

      <section id="projekter" aria-labelledby="work-heading">
        <div className="work-toolbar">
          <h2 id="work-heading">Projekter <sup>({projects.length})</sup></h2>
          <div role="group" aria-label="Vis projekter som">
            <button type="button" aria-pressed={!listView} onClick={() => setListView(false)}>Galleri</button>
            <button type="button" aria-pressed={listView} onClick={() => setListView(true)}>Liste</button>
          </div>
        </div>
        <div className={listView ? "case-list" : "case-grid"}>
          {projects.map((project) => (
            <Link className="case-link" key={project.slug} to={`/projects/${project.slug}`}>
              <div className="case-photo" data-project={project.slug}>
                <ProjectImage
                  src={listView ? project.image : project.galleryImage ?? project.image}
                  alt=""
                  loading="lazy"
                  sizes={listView ? "96px" : "auto, (max-width: 700px) 92vw, 54vw"}
                />
              </div>
              <div className="case-caption">
                <h3>{project.title}</h3>
                <span>{project.category ?? project.year}</span>
              </div>
              <LinkArrow />
            </Link>
          ))}
        </div>
      </section>

      <footer id="kontakt">
        <h2>Lad os kreere <em>sammen.</em></h2>
        <div className="contact-row">
          <a href="mailto:martinhammerum2@gmail.com">martinhammerum2@gmail.com</a>
          <a href="https://www.linkedin.com/in/martin-%C3%A6rensgaard-a649a026b/" rel="noreferrer" target="_blank">
            LinkedIn <LinkArrow />
          </a>
          <a href="https://github.com/25maae" rel="noreferrer" target="_blank">
            GitHub <LinkArrow />
          </a>
          <Link to="/">Til toppen ↑</Link>
        </div>
      </footer>
    </>
  );
}

export default HomePage;
