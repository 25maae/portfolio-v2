import LinkArrow from "../components/LinkArrow";
import portrait from "../images/portraet-about.webp";
import "./AboutPage.css";

const tools = ["Figma", "Illustrator", "Photoshop", "HTML", "CSS", "React", "Supabase", "GitHub"];

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-profile" aria-labelledby="about-heading">
        <h1 id="about-heading">Om <em>mig</em></h1>
        <figure className="about-portrait">
          <div>
            <img src={portrait} width="1440" height="1545" alt="Martin i sort jakke med armene over kors" />
          </div>
          <figcaption>
            <span>Martin Hammerum Ærensgaard</span>
            <span>Aarhus, DK</span>
          </figcaption>
        </figure>
        <div className="about-copy">
          <p className="about-intro">Jeg er Martin, 24&nbsp;år, og jeg læser multimediedesign i Aarhus.</p>
          <p>
            Jeg kan godt lide at have hænderne i både design og kode.
            Et layout kan se godt ud i Figma, men hvordan føles det
            at bruge på en telefon?
          </p>
          <p>
            Jeg trives med at sparre med andre og tager gerne selv ansvar.
            Når jeg først er i gang med et projekt, slipper jeg det sjældent,
            før detaljerne er på plads.
          </p>
          <a href="mailto:martinhammerum2@gmail.com">martinhammerum2@gmail.com <LinkArrow /></a>
        </div>
      </section>
      <section className="about-toolbox" aria-labelledby="tools-heading">
        <h2 id="tools-heading">Mine værktøjer</h2>
        <ul>
          {tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
      </section>
    </div>
  );
}
