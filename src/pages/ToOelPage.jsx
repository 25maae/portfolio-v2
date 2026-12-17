import { useId, useRef, useState } from "react";
import CaseStudy from "../components/CaseStudy";
import LinkArrow from "../components/LinkArrow";
import ProjectImage from "../components/ProjectImage";
import { toOel as project } from "../data/projects";
import "./ToOelPage.css";

function LabelsShowcase() {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const dialog = useRef(null);
  const current = project.labels[selected];

  return (
    <section className="study-section study-gallery to-oel-labels" aria-labelledby={id}>
      <h2 id={id}>Etiketterne i detaljer</h2>
      <div className="to-oel-label-sidebar">
        <div className="study-controls" role="group" aria-labelledby={id}>
          {project.labels.map((label, index) => (
            <button
              key={label.title}
              type="button"
              aria-pressed={selected === index}
              aria-controls={`${id}-preview`}
              onClick={() => setSelected(index)}
            >
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              {label.title}
              <LinkArrow />
            </button>
          ))}
        </div>
        <div className="to-oel-label-copy" aria-live="polite">
          <p>{current.caption}</p>
          <p className="study-note">{current.abv} · 33 cl dåse</p>
        </div>
      </div>

      <div className="study-preview to-oel-label-preview" id={`${id}-preview`} aria-live="polite">
        {project.labels.map((label, index) => (
          <ProjectImage
            key={label.image}
            src={label.image}
            alt={label.alt}
            aria-hidden={selected !== index}
            width="1400"
            height="540"
            loading="lazy"
          />
        ))}
        <button
          type="button"
          aria-label={`Forstør ${current.title}`}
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

      <dialog ref={dialog} className="study-zoom" aria-label={current.title} data-lenis-prevent="">
        <form method="dialog">
          {current.title}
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

export default function ToOelPage() {
  return (
    <CaseStudy
      project={project}
      coverAlt="Tre øldåser med specialdesignede etiketter for To Øl"
    >
      <section className="study-section to-oel-intro">
        <div>
          <h2>Tre øl, tre udtryk</h2>
          <p>{project.description}</p>
          <p className="study-note">{project.note}</p>
        </div>
        <div className="study-image">
          <ProjectImage
            src={project.groupImage}
            alt="Berliner Weisse, IPA og Triple Bock dåser opstillet side om side med kondensdråber"
            width="600"
            height="800"
            loading="lazy"
          />
        </div>
      </section>

      <LabelsShowcase />

      <section className="study-section to-oel-cans" aria-labelledby="to-oel-cans-heading">
        <h2 id="to-oel-cans-heading">Serien på dåse</h2>
        <div className="to-oel-cans-grid">
          {project.labels.map((item) => (
            <figure key={item.title}>
              <div className="to-oel-can-frame">
                <ProjectImage
                  src={item.canImage}
                  alt={`Studie-mockup af To Øl ${item.title} dåse`}
                  width="1000"
                  height="1000"
                  loading="lazy"
                />
              </div>
              <figcaption>
                <span>{item.title}</span>
                <span>{item.abv}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </CaseStudy>
  );
}
