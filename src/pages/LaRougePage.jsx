import CaseStudy, { BeforeAfter, CaseGallery, ProjectLink, StudyAccordion } from "../components/CaseStudy";
import ProjectImage from "../components/ProjectImage";
import { laRouge as project } from "../data/projects";
import "./LaRougePage.css";

export default function LaRougePage() {
  return (
    <CaseStudy
      project={project}
      title={<>La Rouge <span>/</span><br />D’occasion</>}
      coverAlt="D’occasions webshop på en iMac"
    >
      <section className="study-section study-intro-sticky rouge-intro" aria-labelledby="rouge-intro-heading">
        <div>
          <h2 id="rouge-intro-heading">Et nyt subbrand</h2>
          <p>{project.description}</p>
          <StudyAccordion items={project.background} />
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

      <BeforeAfter
        heading="Webshoppen"
        label="Vis webshoppen før eller efter redesign"
        pages={project.shopPages}
        beforeWidth={1012}
        beforeHeight={720}
        afterWidth={2160}
        afterHeight={1536}
        className="rouge-comparison"
      />

      <section className="study-section study-outlook" aria-labelledby="rouge-outlook-heading">
        <h2 id="rouge-outlook-heading">Næste skridt</h2>
        <div>
          <p>{project.nextSteps}</p>
          <ProjectLink link={project.designLink} />
        </div>
      </section>
    </CaseStudy>
  );
}
