import { useId, useRef, useState } from "react";
import CaseStudy, { ProjectLink } from "../components/CaseStudy";
import LinkArrow from "../components/LinkArrow";
import ProjectImage from "../components/ProjectImage";
import { mellemrum as project } from "../data/projects";
import "./MellemrumPage.css";

function BackgroundAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);
  const baseId = useId();

  return (
    <div className="mellemrum-accordion">
      {items.map(({ title, paragraphs }, index) => {
        const isOpen = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div className="mellemrum-accordion-item" key={title} data-open={isOpen || undefined}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span>{title}</span>
                <span className="mellemrum-accordion-icon" aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="mellemrum-accordion-panel"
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

function AuditShowcase() {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const dialog = useRef(null);
  const current = project.audits[selected];

  return (
    <section className="study-section study-gallery mellemrum-audits" aria-labelledby={id}>
      <h2 id={id}>Udvalgte audits</h2>
      <div className="mellemrum-audit-sidebar">
        <div className="study-controls" role="group" aria-labelledby={id}>
          {project.audits.map((audit, index) => (
            <button
              key={audit.title}
              type="button"
              aria-pressed={selected === index}
              aria-controls={`${id}-preview`}
              onClick={() => setSelected(index)}
            >
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              {audit.title}
              <LinkArrow />
            </button>
          ))}
        </div>
        <div className="mellemrum-audit-copy" aria-live="polite">
          <p>{current.description}</p>
          <p className="study-note">{project.auditsNote}</p>
        </div>
      </div>

      <div className="study-preview mellemrum-audit-preview" id={`${id}-preview`} aria-live="polite">
        {project.audits.map((audit, index) => (
          <ProjectImage
            key={audit.image}
            src={audit.image}
            alt={audit.alt}
            aria-hidden={selected !== index}
            width="1080"
            height="600"
            loading="lazy"
          />
        ))}
        <button
          type="button"
          aria-label={`Forstør Audit ${selected + 1}: ${current.title}`}
          onClick={() => dialog.current.showModal()}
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
      </div>

      <dialog ref={dialog} className="study-zoom" aria-label={`Audit ${selected + 1}: ${current.title}`} data-lenis-prevent="">
        <form method="dialog">
          Audit {selected + 1} — {current.title}
          <button type="submit">
            Luk <span aria-hidden="true">×</span>
          </button>
        </form>
        <div>
          <ProjectImage src={current.image} alt={current.alt} loading="lazy" />
        </div>
      </dialog>
    </section>
  );
}

export default function MellemrumPage() {
  return (
    <CaseStudy
      project={project}
      coverAlt="Mellemrum eventplatformen på en iMac"
    >
      <section className="study-section mellemrum-intro">
        <div>
          <h2>Fra hurtig prototype til stabil platform</h2>
          <p>{project.description}</p>
          <BackgroundAccordion items={project.background} />
        </div>
        <div className="study-image">
          <ProjectImage
            src={project.frontImage}
            alt="Forsiden af Mellemrum med kultur i Aarhus og knap til kommende events"
            width="1900"
            height="944"
            loading="lazy"
          />
        </div>
      </section>

      <AuditShowcase />

      <section className="study-section mellemrum-live" aria-labelledby="mellemrum-live-heading">
        <div className="mellemrum-live-header">
          <h2 id="mellemrum-live-heading">Platformen i praksis</h2>
        </div>
        <div className="mellemrum-live-grid">
          {project.liveViews.map((view) => (
            <figure key={view.title}>
              <div className="mellemrum-live-screen">
                <ProjectImage
                  src={view.image}
                  alt={view.alt}
                  width="999"
                  height="779"
                  loading="lazy"
                />
              </div>
              <figcaption>{view.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="study-section mellemrum-outlook">
        <h2>Næste skridt</h2>
        <div>
          <p>{project.nextSteps}</p>
          <ProjectLink link={project.auditsLink} />
        </div>
      </section>
    </CaseStudy>
  );
}
