import { useId, useState } from "react";
import CaseStudy, { ImageZoom, ProjectLink, StudyAccordion } from "../components/CaseStudy";
import LinkArrow from "../components/LinkArrow";
import ProjectImage from "../components/ProjectImage";
import { mellemrum as project } from "../data/projects";
import "./MellemrumPage.css";

function AuditShowcase() {
  const [selected, setSelected] = useState(0);
  const id = useId();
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

      <div className="study-preview mellemrum-audit-preview" id={`${id}-preview`}>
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
        <ImageZoom
          src={current.image}
          alt={current.alt}
          title={`Audit ${selected + 1} — ${current.title}`}
          label={`Forstør Audit ${selected + 1}: ${current.title}`}
        />
      </div>
    </section>
  );
}

export default function MellemrumPage() {
  return (
    <CaseStudy
      project={project}
      coverAlt="Mellemrum eventplatformen på en iMac"
    >
      <section className="study-section study-intro-sticky mellemrum-intro" aria-labelledby="mellemrum-intro-heading">
        <div>
          <h2 id="mellemrum-intro-heading">Fra hurtig prototype til stabil platform</h2>
          <p>{project.description}</p>
          <StudyAccordion items={project.background} />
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
        <h2 id="mellemrum-live-heading">Platformen i praksis</h2>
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

      <section className="study-section study-outlook" aria-labelledby="mellemrum-outlook-heading">
        <h2 id="mellemrum-outlook-heading">Næste skridt</h2>
        <div>
          <p>{project.nextSteps}</p>
          <ProjectLink link={project.auditsLink} />
        </div>
      </section>
    </CaseStudy>
  );
}
