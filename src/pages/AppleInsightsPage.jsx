import CaseStudy, { CaseGallery } from "../components/CaseStudy";
import ProjectImage from "../components/ProjectImage";
import { appleInsights as project } from "../data/projects";

export default function AppleInsightsPage() {
  return (
    <CaseStudy project={project} coverAlt="Apple Insights 2026 på startskærmen af en iPhone">
      <section className="study-section" aria-labelledby="apple-intro-heading">
        <div>
          <h2 id="apple-intro-heading">Fra Indstillinger til Insights</h2>
          <p>{project.description}</p>
          <p className="study-note">{project.note}</p>
        </div>
        <ProjectImage
          src={project.galleryImage}
          alt="Hjemmeskærmen og genvejen til Insights 2026 i Indstillinger"
          sizes="(max-width: 700px) 92vw, 51vw"
          width="1200"
          height="900"
          loading="lazy"
        />
      </section>

      <CaseGallery
        heading="Året i fotos"
        steps={project.photoSteps}
        sizes="(max-width: 700px) 162vw, 68vw"
        width={1200}
        height={900}
      />

      <section className="study-section" aria-labelledby="apple-design-heading">
        <div>
          <h2 id="apple-design-heading">Designsystemet</h2>
          <p>
            Vi tog udgangspunkt i Apples designsystem og byggede videre på
            den typografi og de ikoner, du kender fra iOS. Vores egne
            gradienter giver Insights sit særpræg og går igen fra årstallet
            i appikonet til de personlige titler.
          </p>
        </div>
        <ProjectImage
          src={project.designImage}
          alt="Designsystemets ikoner, Memojis, typografi og eksempler på tal og overskrifter"
          width="1389"
          height="777"
          loading="lazy"
        />
      </section>
    </CaseStudy>
  );
}
