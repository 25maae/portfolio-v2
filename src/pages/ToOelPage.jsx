import { useId, useState } from "react";
import CaseStudy, { ImageZoom } from "../components/CaseStudy";
import LinkArrow from "../components/LinkArrow";
import ProjectImage from "../components/ProjectImage";
import { toOel as project } from "../data/projects";
import "./ToOelPage.css";

function LabelsShowcase() {
  const [selected, setSelected] = useState(0);
  const id = useId();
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

      <div className="study-preview to-oel-label-preview" id={`${id}-preview`}>
        {project.labels.map((label, index) => (
          <ProjectImage
            key={label.image}
            src={label.image}
            alt={label.alt}
            aria-hidden={selected !== index}
            width="2483"
            height="900"
            loading="lazy"
          />
        ))}
        <ImageZoom src={current.image} alt={current.alt} title={current.title} />
      </div>
    </section>
  );
}

export default function ToOelPage() {
  return (
    <CaseStudy
      project={project}
      coverAlt="Tre øldåser med specialdesignede etiketter for To Øl"
    >
      <section className="study-section to-oel-intro" aria-labelledby="to-oel-intro-heading">
        <div>
          <h2 id="to-oel-intro-heading">Tre øl, tre udtryk</h2>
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
