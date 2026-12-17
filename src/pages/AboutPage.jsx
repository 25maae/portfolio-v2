import LinkArrow from "../components/LinkArrow";
import portraitSmall from "../images/portraet-about-768.webp";
import portrait from "../images/portraet-about.webp";
import portraitLarge from "../images/portraet-about-2200.webp";
import "./AboutPage.css";

const tools = ["Figma", "Illustrator", "Photoshop", "HTML", "CSS", "React", "Supabase", "GitHub"];

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-profile" aria-labelledby="about-heading">
        <h1 id="about-heading">Om mig</h1>
        <figure className="about-portrait">
          <img
            className="portrait-image"
            src={portrait}
            srcSet={`${portraitSmall} 768w, ${portrait} 1440w, ${portraitLarge} 2200w`}
            sizes="(max-width: 700px) 118vw, min(66vw, 118svh, 2200px)"
            width="1440"
            height="1545"
            alt="Martin i sort jakke med armene over kors"
            fetchPriority="high"
          />
          <figcaption>Martin Hammerum Ærensgaard</figcaption>
        </figure>
        <div className="about-copy">
          <p className="about-intro">
            Jeg er Martin, en 24-årig multimediedesign-studerende med hænderne i
            både design og programmering.
          </p>
          <p>
            Jeg nyder at arbejde med det visuelle samt de tanker, der skaber
            fantastiske brugeroplevelser, og jeg sætter stor pris på systemer,
            når det kommer til digitale løsninger. Når jeg først er i gang med
            et projekt, slipper jeg det sjældent, før detaljerne er på plads.
          </p>
          <p>
            Jeg trives i teams med samarbejde og sparring, men tager også gerne
            selvstændigt ansvar. Mit arbejde kendetegnes af struktur, sans for
            detaljer og en drivkraft i at bringe idéer til live.
          </p>
          <a className="email-link" href="mailto:martinhammerum2@gmail.com">martinhammerum2@gmail.com <LinkArrow /></a>
        </div>
      </section>
      <section className="about-toolbox" aria-labelledby="tools-heading">
        <h2 id="tools-heading">Mine værktøjer</h2>
        <ul>
          {tools.map((tool) => (
            <li key={tool}>
              <img src={`${import.meta.env.BASE_URL}${tool.toLowerCase()}-logo.svg`} alt="" width="24" height="24" />
              {tool}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
