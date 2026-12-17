import CaseStudy, { CaseGallery } from "../components/CaseStudy";
import ProjectImage from "../components/ProjectImage";
import { wantedArchives as project } from "../data/projects";
import "./WantedArchivesPage.css";

export default function WantedArchivesPage() {
  return (
    <CaseStudy
      project={project}
      title={<>Wanted<br />Archives</>}
      coverAlt="Wanted Archives webshop vist på MacBook og iPhone"
    >
      <section className="study-section wanted-intro" aria-labelledby="wanted-intro-heading">
        <div>
          <h2 id="wanted-intro-heading">Brugeroplevelse og æstetik</h2>
          <p>{project.description}</p>
        </div>
        <div className="study-image">
          <ProjectImage
            src={project.introImage}
            alt="Wanted Archives webshop vist på en MacBook Pro med kollektionsoversigt"
            sizes="(max-width: 700px) 92vw, 51vw"
            width="1200"
            height="900"
            loading="lazy"
          />
        </div>
      </section>

      <CaseGallery
        heading="Webshoppen"
        steps={project.shopSteps}
        width={1904}
        height={944}
        enlarge
      />

      <section className="study-section wanted-campaign" aria-labelledby="wanted-campaign-heading">
        <div>
          <h2 id="wanted-campaign-heading">Kampagne og kunderejse</h2>
          <p>
            Kunderejsen starter på Instagram under @wanted.archives med
            drop-annonceringer, stories og direkte link til webshoppen, så det
            rå udtryk hænger sammen fra første opslag til køb.
          </p>
        </div>
        <div className="study-image">
          <ProjectImage
            src={project.instaImage}
            alt="Tre iPhones med Wanted Archives Instagram-profil, 9/4 Drop opslag og story"
            sizes="(max-width: 700px) 92vw, 51vw"
            width="1200"
            height="900"
            loading="lazy"
          />
        </div>
      </section>
    </CaseStudy>
  );
}
