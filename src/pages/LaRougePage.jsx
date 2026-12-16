import { useId, useState } from "react";
import CaseStudy, { CaseGallery, ProjectLink } from "../components/CaseStudy";
import ProjectImage from "../components/ProjectImage";
import { laRouge as project } from "../data/projects";
import "./LaRougePage.css";

function BackgroundAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);
  const baseId = useId();

  return (
    <div className="rouge-accordion">
      {items.map(({ title, paragraphs }, index) => {
        const isOpen = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div className="rouge-accordion-item" key={title} data-open={isOpen || undefined}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span>{title}</span>
                <span className="rouge-accordion-icon" aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="rouge-accordion-panel"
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

function ShopComparison() {
  const [after, setAfter] = useState(true);

  return (
    <section className="study-section shop-comparison" aria-labelledby="shop-heading">
      <div className="shop-toolbar">
        <h2 id="shop-heading">Webshoppen</h2>
        <div role="group" aria-label="Vis webshoppen før eller efter redesign">
          <button type="button" aria-pressed={!after} aria-controls="shop-pages" onClick={() => setAfter(false)}>
            Før
          </button>
          <button type="button" aria-pressed={after} aria-controls="shop-pages" onClick={() => setAfter(true)}>
            Efter
          </button>
        </div>
      </div>
      <div id="shop-pages" aria-live="polite">
        {project.shopPages.map((page) => (
          <figure key={page.title}>
            <div className="shop-screen">
              <ProjectImage
                src={page.beforeImage}
                alt={page.before}
                aria-hidden={after}
                width="1012"
                height="720"
                loading="lazy"
              />
              <ProjectImage
                src={page.afterImage}
                alt={page.after}
                aria-hidden={!after}
                width="2160"
                height="1536"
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

export default function LaRougePage() {
  return (
    <CaseStudy
      project={project}
      title={<>La Rouge <span>/</span><br />D’occasion</>}
      coverAlt="D’occasions webshop på en iMac"
    >
      <section className="study-section rouge-intro">
        <div>
          <h2>Et nyt subbrand</h2>
          <p>{project.description}</p>
          <BackgroundAccordion items={project.background} />
        </div>
        <div className="study-image">
          <ProjectImage
            src={project.image}
            alt="Webshoppens to indgange til køb af secondhand og indlevering af tøj"
            sizes="(max-width: 700px) 227vw, 126vw"
            width="1200"
            height="900"
            loading="lazy"
          />
        </div>
      </section>

      <CaseGallery heading="Visuel identitet" steps={project.process} width={1080} height={600} enlarge />

      <ShopComparison />

      <section className="study-section rouge-outlook">
        <h2>Næste skridt</h2>
        <div>
          <p>{project.nextSteps}</p>
          <ProjectLink link={project.designLink} />
        </div>
      </section>
    </CaseStudy>
  );
}
