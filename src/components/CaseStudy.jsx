import { useId, useRef, useState } from "react";
import { useLenis } from "/utils/lenis";
import LinkArrow from "./LinkArrow";
import ProjectImage from "./ProjectImage";
import "./CaseStudy.css";

export function ProjectLink({ link }) {
  return (
    <a href={link.href} target="_blank" rel="noreferrer">
      {link.label} <LinkArrow />
    </a>
  );
}

export function CaseGallery({ heading, steps, sizes, width, height, enlarge = false }) {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const dialog = useRef(null);
  const current = steps[selected];

  return (
    <section className="study-section study-gallery" aria-labelledby={id}>
      <h2 id={id}>{heading}</h2>
      <div className="study-controls" role="group" aria-labelledby={id}>
        {steps.map((step, index) => (
          <button
            key={step.image}
            type="button"
            aria-pressed={selected === index}
            aria-controls={`${id}-preview`}
            onClick={() => setSelected(index)}
          >
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            {step.title}
            <LinkArrow />
          </button>
        ))}
      </div>
      <div className="study-preview" id={`${id}-preview`} aria-live="polite">
        {steps.map((step, index) => (
          <ProjectImage
            key={step.image}
            src={step.image}
            alt={step.alt}
            aria-hidden={selected !== index}
            sizes={sizes}
            width={width}
            height={height}
            loading="lazy"
          />
        ))}
        {enlarge && (
          <button type="button" aria-label={`Forstør ${current.title}`} onClick={() => dialog.current.showModal()}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M3 8V3h5m4 0h5v5m0 4v5h-5m-4 0H3v-5" />
            </svg>
          </button>
        )}
      </div>
      {enlarge && (
        <dialog ref={dialog} className="study-zoom" aria-label={current.title} data-lenis-prevent="">
          <form method="dialog">
            {current.title}
            <button type="submit">Luk <span aria-hidden="true">×</span></button>
          </form>
          <div>
            <ProjectImage src={current.image} alt={current.alt} loading="lazy" />
          </div>
        </dialog>
      )}
    </section>
  );
}

export default function CaseStudy({ project, title = project.title, coverAlt, label = "Værktøjer", children }) {
  const [primary, ...resources] = project.links ?? [];
  const lenis = useLenis();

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
    <article className="study" data-project={project.slug}>
      <header className="study-hero">
        <div>
          <p className="study-meta">{project.category} <span>/</span> {project.year}</p>
          <h1>{title}</h1>
          <p className="study-summary">{project.summary}</p>
          {primary && <ProjectLink link={primary} />}
        </div>
        <ProjectImage
          className="study-cover"
          src={project.image}
          alt={coverAlt}
          sizes="(max-width: 700px) 100vw, 68vw"
          width="1200"
          height="900"
          fetchPriority="high"
        />
      </header>

      <div className="study-details">
        <h2 id="tools-heading">{label}</h2>
        <ul aria-labelledby="tools-heading">
          {project.tags.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
        {resources.length > 0 && (
          <div>
            {resources.map((link) => <ProjectLink key={link.href} link={link} />)}
          </div>
        )}
      </div>

      {children}

      <nav className="study-end" aria-label="Projektnavigation">
        <a className="back-to-top" href="#top" onClick={handleScrollTop}>
          Til toppen <LinkArrow />
        </a>
        {primary && <ProjectLink link={primary} />}
      </nav>
    </article>
  );
}
