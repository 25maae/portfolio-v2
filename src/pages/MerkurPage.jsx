import CaseStudy, { CaseGallery } from "../components/CaseStudy";
import ProjectImage from "../components/ProjectImage";
import { merkur as project } from "../data/projects";
import "./MerkurPage.css";

export default function MerkurPage() {
  return (
    <CaseStudy
      project={project}
      title={<>Merkur<br />Andelskasse</>}
      coverAlt="Lilla og hvide visitkort med Merkur Andelskasses nye logo"
    >
      <section className="study-section merkur-intro" aria-labelledby="merkur-intro-heading">
        <div>
          <h2 id="merkur-intro-heading">En ny visuel retning</h2>
          <p>{project.description}</p>
          <p className="study-note">{project.note}</p>
        </div>
        <div className="study-image">
          <ProjectImage
            src={project.signImage}
            alt="Facade-skilt i mørkt metal med Merkur Andelskasses nye lilla logo mod lys beton"
            sizes="(max-width: 700px) 92vw, 51vw"
            width="1200"
            height="900"
            loading="lazy"
          />
        </div>
      </section>

      <CaseGallery
        heading="Identiteten i brug"
        steps={project.identitySteps}
        sizes="(max-width: 700px) 92vw, 51vw"
        width={1200}
        height={900}
        enlarge
      />
    </CaseStudy>
  );
}
