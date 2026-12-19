import { useRef } from "react";
import { Link } from "react-router";
import { useLenis } from "/utils/lenis";
import LinkArrow from "../components/LinkArrow";
import ProjectImage from "../components/ProjectImage";
import projects from "../data/projects";
import portraitSmall from "../images/portrait-home-768.webp";
import "./HomePage.css";

function HomePage({ listView, setListView }) {
  const coverRef = useRef(null);
  const lenis = useLenis(({ scroll }) => {
    const cover = coverRef.current;
    if (!cover) return;
    const height = cover.offsetHeight || 1;
    const progress = Math.min(1, Math.max(0, scroll / height));
    cover.style.setProperty("--hero-scroll", progress.toFixed(4));
  });

  function handleScrollTop(event) {
    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenis) {
      lenis.scrollTo(0, { immediate: reduceMotion });
    } else {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
    }
  }

  return (
    <>
      <section className="cover" ref={coverRef} aria-label="Introduktion">
        <h1 aria-label="Martin Hammerum Ærensgaard">
          <span>Martin</span>
          <span>Ærensgaard</span>
        </h1>
        <div className="portrait" aria-hidden="true">
          <svg className="portrait-filter-defs" aria-hidden="true" focusable="false">
            <defs>
              <filter id="portrait-solid" colorInterpolationFilters="sRGB">
                <feComponentTransfer>
                  <feFuncA type="linear" slope="3.5" intercept="-0.4" />
                </feComponentTransfer>
              </filter>
            </defs>
          </svg>
          <img
            className="portrait-image"
            src={`${import.meta.env.BASE_URL}portrait-lossless.webp`}
            srcSet={`${portraitSmall} 768w, ${import.meta.env.BASE_URL}portrait-lossless.webp 1198w`}
            sizes="(max-width: 700px) 90vw, clamp(46vw, 84svh, 61vw)"
            width="1198"
            height="1313"
            alt=""
            fetchPriority="high"
          />
        </div>
        <p>Design &amp; kode<br />Aarhus, DK</p>
      </section>

      <section id="projekter" aria-labelledby="work-heading">
        <div className="work-toolbar">
          <h2 id="work-heading">Projekter <sup>({projects.length})</sup></h2>
          <div role="group" aria-label="Vis projekter som">
            <button type="button" aria-pressed={!listView} onClick={() => setListView(false)}>
              <svg width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9z" />
              </svg>
              Galleri
            </button>
            <button type="button" aria-pressed={listView} onClick={() => setListView(true)}>
              <svg width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M1 2h14v2H1zM1 7h14v2H1zM1 12h14v2H1z" />
              </svg>
              Liste
            </button>
          </div>
        </div>
        <div className={listView ? "case-list" : "case-grid"}>
          {projects.map((project, index) => (
            <Link className="case-link" key={project.slug} to={`/projects/${project.slug}`}>
              <div className="case-photo" data-project={project.slug}>
                <ProjectImage
                  src={project.galleryImage ?? project.image}
                  alt=""
                  loading="lazy"
                  sizes={listView ? "120px" : "(max-width: 700px) 92vw, 46vw"}
                />
              </div>
              <div className="case-caption">
                <span className="case-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="case-meta">
                  <h3>{project.title}</h3>
                  <span>{project.category ?? project.year}</span>
                </div>
              </div>
              <LinkArrow />
            </Link>
          ))}
        </div>
      </section>

      <footer id="kontakt">
        <h2>Lad os kreere sammen.</h2>
        <div className="contact-row">
          <a className="email-link" href="mailto:martinhammerum2@gmail.com">martinhammerum2@gmail.com <LinkArrow /></a>
          <a href="https://www.linkedin.com/in/martin-%C3%A6rensgaard-a649a026b/" rel="noopener noreferrer" target="_blank">
            LinkedIn <LinkArrow />
          </a>
          <a href="https://github.com/25maae" rel="noopener noreferrer" target="_blank">
            GitHub <LinkArrow />
          </a>
          <a className="back-to-top" href="#top" onClick={handleScrollTop}>
            Til toppen <LinkArrow />
          </a>
        </div>
      </footer>
    </>
  );
}

export default HomePage;
