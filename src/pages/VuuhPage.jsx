import CaseStudy, { BeforeAfter, CaseGallery, ImageZoom, ProjectLink, StudyAccordion } from "../components/CaseStudy";
import ProjectImage from "../components/ProjectImage";
import { vuuh as project } from "../data/projects";
import "./VuuhPage.css";

const componentsAlt =
  "Overblik over nye onboarding-komponenter: progress tracker, Connect to Shopify-tilstande, succes- og fejlbeskeder, loading-states, in-context guidance og Shopify-autofill.";

export default function VuuhPage() {
  return (
    <CaseStudy
      project={project}
      coverAlt="Vuuhs nye onboarding-dashboard på en iMac"
    >
      <section className="study-section study-intro-sticky vuuh-intro" aria-labelledby="vuuh-intro-heading">
        <div>
          <h2 id="vuuh-intro-heading">Et tydeligere onboardingflow</h2>
          <p>{project.description}</p>
          <StudyAccordion items={project.background} />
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

      <BeforeAfter
        heading="Før og efter redesign"
        label="Vis Vuuh før eller efter redesign"
        pages={project.comparisonPages}
        beforeWidth={2880}
        beforeHeight={1800}
        className="vuuh-comparison"
      />

      <section className="study-section vuuh-components" aria-labelledby="vuuh-components-heading">
        <div>
          <h2 id="vuuh-components-heading">Komponenter og feedback</h2>
          <p>{project.componentsDescription}</p>
        </div>
        <div className="study-image vuuh-components-frame">
          <ProjectImage
            src={project.componentsImage}
            alt={componentsAlt}
            width="1080"
            height="600"
            loading="lazy"
          />
          <ImageZoom
            src={project.componentsImage}
            alt={componentsAlt}
            title="Komponenter og feedback"
          />
        </div>
      </section>

      <section className="study-section study-outlook" aria-labelledby="vuuh-outlook-heading">
        <h2 id="vuuh-outlook-heading">Næste skridt</h2>
        <div>
          <p>{project.nextSteps}</p>
          <ProjectLink link={project.designLink} />
        </div>
      </section>
    </CaseStudy>
  );
}
