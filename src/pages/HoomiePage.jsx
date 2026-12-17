import { useId, useState } from "react";
import CaseStudy, { CaseGallery } from "../components/CaseStudy";
import LinkArrow from "../components/LinkArrow";
import ProjectImage from "../components/ProjectImage";
import { hoomie as project } from "../data/projects";
import "./HoomiePage.css";

function AppScreensShowcase() {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const current = project.appScreens[selected];

  return (
    <section className="study-section study-gallery hoomie-screens" aria-labelledby={id}>
      <h2 id={id}>Appens fire områder</h2>
      <div className="hoomie-screen-sidebar">
        <div className="study-controls" role="group" aria-labelledby={id}>
          {project.appScreens.map((screen, index) => (
            <button
              key={screen.title}
              type="button"
              aria-pressed={selected === index}
              aria-controls={`${id}-stage`}
              onClick={() => setSelected(index)}
            >
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              {screen.title}
              <LinkArrow />
            </button>
          ))}
        </div>
        <p className="hoomie-screen-caption" aria-live="polite">
          {current.caption}
        </p>
      </div>
      <div className="study-preview hoomie-stage" id={`${id}-stage`}>
        {project.appScreens.map((screen, index) => (
          <ProjectImage
            key={screen.image}
            src={screen.image}
            alt={screen.alt}
            aria-hidden={selected !== index}
            width="669"
            height="1280"
            loading="lazy"
          />
        ))}
      </div>
    </section>
  );
}

export default function HoomiePage() {
  return (
    <CaseStudy
      project={project}
      coverAlt="Hoomie webapp vist på to smartphones med velkomstskærm og forside"
    >
      <section className="study-section hoomie-intro" aria-labelledby="hoomie-intro-heading">
        <div>
          <h2 id="hoomie-intro-heading">Hverdagen under samme tag</h2>
          <p>{project.description}</p>
        </div>
        <div className="study-image">
          <ProjectImage
            src={project.phonesImage}
            alt="Tre Hoomie-skærme side om side: Opgaver, Kalender og Indkøb"
            sizes="(max-width: 700px) 92vw, 51vw"
            width="1200"
            height="1200"
            loading="lazy"
          />
        </div>
      </section>

      <AppScreensShowcase />

      <CaseGallery
        heading="Designproces"
        steps={project.designSteps}
        width={1500}
        height={920}
        enlarge
      />
    </CaseStudy>
  );
}
