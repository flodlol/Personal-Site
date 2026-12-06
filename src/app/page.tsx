import site from "../styles/pages/site.module.css";
import ProjectList from "./components/ProjectList";
import Disclosure from "./components/Disclosure";
import LinkPreview from "./components/LinkPreview";
import { DiscordButton, EmailButton } from "./components/Contact";
import HitCounter from "./components/HitCounter";
import LocalTime from "./components/LocalTime";
import {
  currentProjects,
  pastProjects,
  smallerPythonProjects,
} from "./content/projects";

const MAIN_PROJECTS = ["study-track", "tagbridge", "tallyho", "cuelog", "hand-outs"];

export default function Home() {
  const year = new Date().getFullYear();
  const allProjects = [
    ...currentProjects,
    ...pastProjects,
    ...smallerPythonProjects,
  ];
  const mainProjects = allProjects.filter((p) => MAIN_PROJECTS.includes(p.id));
  const otherProjects = allProjects.filter((p) => !MAIN_PROJECTS.includes(p.id));

  return (
    <div className={site.page}>
      <header className={`${site.header} ${site.enter}`}>
        <div>
          <h1 className={site.name}>Jonas Meuleman</h1>
          <p className={site.role}>Ghent, Belgium</p>
        </div>
        <LocalTime className={site.time} />
      </header>

      <main>
        <section className={`${site.section} ${site.enter}`} aria-label="About">
          <p className={site.about}>
            I study industrial engineering at{" "}
            <LinkPreview
              className={site.link}
              href="https://iiw.kuleuven.be/english/index.html"
            >
              KU Leuven
            </LinkPreview>{" "}
            and make tools whenever something bugs me. Most are for me. One of
            them,{" "}
            <LinkPreview
              className={site.link}
              href="https://study-track.app"
              image="/study-track/og-home.png"
            >
              Study-Track
            </LinkPreview>
            , ended up with over 20k people using it. It all started with an
            HTML class in elementary school, then Discord bots, Minecraft
            servers and Python, and I never really stopped.
          </p>
          <span className={site.signature} role="img" aria-label="Jonas" />
        </section>

        <section
          className={`${site.section} ${site.enter}`}
          aria-labelledby="projects"
        >
          <h2 className={site.heading} id="projects">
            Projects
          </h2>
          <ProjectList projects={mainProjects} />
        </section>

        <section
          className={`${site.section} ${site.enter}`}
          aria-label="Other things"
        >
          <Disclosure title="Other things">
            <ProjectList projects={otherProjects} />
          </Disclosure>
        </section>


        <section
          className={`${site.section} ${site.enter}`}
          aria-labelledby="contact"
        >
          <h2 className={site.heading} id="contact">
            Contact
          </h2>
          <p className={site.contactText}>
            Send me an <EmailButton />, or find me on{" "}
            <a
              className={site.link}
              href="https://github.com/flodlol"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>{" "}
            and{" "}
            <a
              className={site.link}
              href="https://www.linkedin.com/in/jonas-meuleman"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            .
          </p>
          <p className={site.contactText}>
            On Discord? <DiscordButton />
          </p>
        </section>
      </main>

      <footer className={`${site.footer} ${site.enter}`}>
        <span>© {year} Jonas Meuleman</span>
        <span>
          <HitCounter /> visits ·{" "}
          <a
            className={site.footerLink}
            href="https://github.com/flodlol/Personal-Site"
            target="_blank"
            rel="noopener noreferrer"
          >
            Source
          </a>
        </span>
      </footer>
    </div>
  );
}
