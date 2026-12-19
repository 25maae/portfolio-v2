import { useId, useRef, useState } from "react";
import { useLenis } from "/utils/lenis";
import LinkArrow from "./LinkArrow";
import ProjectImage from "./ProjectImage";
import "./CaseStudy.css";

export function ProjectLink({ link }) {
  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer">
      {link.label} <LinkArrow />
    </a>
  );
}

export function ImageZoom({ src, alt, title, label = `Forstør ${title}` }) {
  const dialog = useRef(null);

  return (
    <>
      <button
        type="button"
        className="study-zoom-trigger"
        aria-label={label}
        onClick={() => dialog.current?.showModal()}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M3 8V3h5m4 0h5v5m0 4v5h-5m-4 0H3v-5" />
        </svg>
      </button>
      <dialog
        ref={dialog}
        className="study-zoom"
        aria-label={title}
        data-lenis-prevent=""
        onClick={(event) => {
          if (event.target === dialog.current) {
            dialog.current.close();
          }
        }}
      >
        <form method="dialog">
          <span>{title}</span>
          <button type="submit">
            Luk <span aria-hidden="true">×</span>
          </button>
        </form>
        <div>
          <ProjectImage src={src} alt={alt} loading="lazy" />
        </div>
      </dialog>
    </>
  );
}

export function StudyAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);
  const baseId = useId();

  return (
    <div className="study-accordion">
      {items.map(({ title, paragraphs }, index) => {
        const isOpen = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div className="study-accordion-item" key={title} data-open={isOpen || undefined}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span>{title}</span>
                <span className="study-accordion-icon" aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="study-accordion-panel"
              inert={!isOpen || undefined}
            >
              <div>
                {paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function BeforeAfter({
  heading,
  label,
  pages,
  beforeWidth,
  beforeHeight,
  afterWidth,
  afterHeight,
  className = "",
}) {
  const [after, setAfter] = useState(true);
  const id = useId();
  const headingId = `${id}-heading`;
  const gridId = `${id}-screens`;

  return (
    <section
      className={`study-section study-comparison ${className}`.trim()}
      aria-labelledby={headingId}
    >
      <div className="study-comparison-toolbar">
        <h2 id={headingId}>{heading}</h2>
        <div role="group" aria-label={label}>
          <button
            type="button"
            aria-pressed={!after}
            aria-controls={gridId}
            onClick={() => setAfter(false)}
          >
            Før
          </button>
          <button
            type="button"
            aria-pressed={after}
            aria-controls={gridId}
            onClick={() => setAfter(true)}
          >
            Efter
          </button>
        </div>
      </div>
      <span className="sr-only" role="status" aria-live="polite">
        {after ? "Viser efter redesign" : "Viser før redesign"}
      </span>
      <div className="study-comparison-grid" id={gridId}>
        {pages.map((page) => (
          <figure key={page.title}>
            <div className="study-comparison-screen">
              <ProjectImage
                src={page.beforeImage}
                alt={page.before}
                aria-hidden={after}
                width={beforeWidth}
                height={beforeHeight}
                loading="lazy"
              />
              <ProjectImage
                src={page.afterImage}
                alt={page.after}
                aria-hidden={!after}
                width={afterWidth ?? beforeWidth}
                height={afterHeight ?? beforeHeight}
                loading="lazy"
              />
            </div>
            <figcaption>{page.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function CaseGallery({ heading, steps, sizes, width, height, enlarge = false }) {
  const [selected, setSelected] = useState(0);
  const id = useId();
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
      <div className="study-preview" id={`${id}-preview`}>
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
          <ImageZoom src={current.image} alt={current.alt} title={current.title} />
        )}
      </div>
    </section>
  );
}

export default function CaseStudy({ project, title = project.title, coverAlt, label = "Værktøjer", children }) {
  const [primary, ...resources] = project.links ?? [];
  const toolsId = useId();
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

      <section className="study-details" aria-labelledby={toolsId}>
        <h2 id={toolsId}>{label}</h2>
        <ul aria-labelledby={toolsId}>
          {project.tags.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
        {resources.length > 0 && (
          <div>
            {resources.map((link) => <ProjectLink key={link.href} link={link} />)}
          </div>
        )}
      </section>

      {children}

      <nav className="study-end" aria-label="Projektnavigation">
        {primary && <ProjectLink link={primary} />}
        <a className="back-to-top" href="#top" onClick={handleScrollTop}>
          Til toppen <LinkArrow />
        </a>
      </nav>
    </article>
  );
}
