import { useId, useRef, useState } from "react";
import CaseStudy, { CaseGallery, ProjectLink } from "../components/CaseStudy";
import ProjectImage from "../components/ProjectImage";
import { vuuh as project } from "../data/projects";
import "./VuuhPage.css";

function BackgroundAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);
  const baseId = useId();

  return (
    <div className="vuuh-accordion">
      {items.map(({ title, paragraphs }, index) => {
        const isOpen = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div className="vuuh-accordion-item" key={title} data-open={isOpen || undefined}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span>{title}</span>
                <span className="vuuh-accordion-icon" aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="vuuh-accordion-panel"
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

function DashboardComparison() {
  const [after, setAfter] = useState(true);

  return (
    <section className="study-section vuuh-comparison" aria-labelledby="vuuh-comparison-heading">
      <div className="vuuh-toolbar">
        <h2 id="vuuh-comparison-heading">Før og efter redesign</h2>
        <div role="group" aria-label="Vis Vuuh før eller efter redesign">
          <button
            type="button"
            aria-pressed={!after}
            aria-controls="vuuh-screens"
            onClick={() => setAfter(false)}
          >
            Før
          </button>
          <button
            type="button"
            aria-pressed={after}
            aria-controls="vuuh-screens"
            onClick={() => setAfter(true)}
          >
            Efter
          </button>
        </div>
      </div>
      <div id="vuuh-screens" aria-live="polite">
        {project.comparisonPages.map((page) => (
          <figure key={page.title}>
            <div className="vuuh-screen">
              <ProjectImage
                src={page.beforeImage}
                alt={page.before}
                aria-hidden={after}
                width="2880"
                height="1800"
                loading="lazy"
              />
              <ProjectImage
                src={page.afterImage}
                alt={page.after}
                aria-hidden={!after}
                width="2880"
                height="1800"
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

function ComponentsShowcase() {
  const dialog = useRef(null);

  return (
    <section className="study-section vuuh-components">
      <div>
        <h2>Komponenter og feedback</h2>
        <p>{project.componentsDescription}</p>
      </div>
      <div className="study-image vuuh-components-frame">
        <ProjectImage
          src={project.componentsImage}
          alt="Overblik over nye onboarding-komponenter: progress tracker, Connect to Shopify-tilstande, succes- og fejlbeskeder, loading-states, in-context guidance og Shopify-autofill."
          width="1080"
          height="600"
          loading="lazy"
        />
        <button
          type="button"
          aria-label="Forstør Komponenter og feedback"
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
      <dialog ref={dialog} className="study-zoom" aria-label="Komponenter og feedback" data-lenis-prevent="">
        <form method="dialog">
          Komponenter og feedback
          <button type="submit">
            Luk <span aria-hidden="true">×</span>
          </button>
        </form>
        <div>
          <ProjectImage
            src={project.componentsImage}
            alt="Overblik over nye onboarding-komponenter: progress tracker, Connect to Shopify-tilstande, succes- og fejlbeskeder, loading-states, in-context guidance og Shopify-autofill."
            loading="lazy"
          />
        </div>
      </dialog>
    </section>
  );
}

export default function VuuhPage() {
  return (
    <CaseStudy
      project={project}
      coverAlt="Vuuhs nye onboarding-dashboard på en iMac"
    >
      <section className="study-section vuuh-intro">
        <div>
          <h2>Et tydeligere onboardingflow</h2>
          <p>{project.description}</p>
          <BackgroundAccordion items={project.background} />
        </div>
        <div className="study-image">
          <ProjectImage
            src={project.image}
            alt="Udsnit af Vuuhs redesignede dashboard med progress tracker, Connect to Shopify og See the Magic"
            sizes="(max-width: 700px) 227vw, 126vw"
            width="1200"
            height="900"
            loading="lazy"
          />
        </div>
      </section>

      <CaseGallery
        heading="Onboarding trin for trin"
        steps={project.onboardingSteps}
        width={2880}
        height={1800}
        enlarge
      />

      <DashboardComparison />

      <ComponentsShowcase />

      <section className="study-section vuuh-outlook">
        <h2>Næste skridt</h2>
        <div>
          <p>{project.nextSteps}</p>
          <ProjectLink link={project.designLink} />
        </div>
      </section>
    </CaseStudy>
  );
}
