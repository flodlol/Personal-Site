import Image from "next/image";
import site from "../../styles/pages/site.module.css";
import type { Project, ProjectModalContentBlock } from "../content/projects";
import {
  formatLinkLabel,
  formatPeriod,
  formatStack,
  projectLinks,
} from "../lib/project-format";
import { renderStoryText } from "../lib/story-text";
import RepoStars from "./RepoStars";

function storyBlocks(project: Project): ProjectModalContentBlock[] {
  if (project.modal?.content) return project.modal.content;
  return (project.modal?.paragraphs ?? []).map((text) => ({
    type: "paragraph" as const,
    text,
  }));
}

function StoryBlock({ block }: { block: ProjectModalContentBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p className={site.storyText}>{renderStoryText(block.text)}</p>;

    case "image":
      return (
        <figure className={site.figure}>
          <a href={block.src} target="_blank" rel="noopener noreferrer">
            <Image
              src={block.src}
              alt={block.alt}
              width={block.width}
              height={block.height}
              sizes="(max-width: 680px) 100vw, 600px"
            />
          </a>
          {block.browser ? (
            <figcaption className={site.caption}>{block.browser.url}</figcaption>
          ) : null}
        </figure>
      );

    case "reelGallery":
      return (
        <div className={site.reels}>
          {block.items.map((item) => (
            <a
              key={item.href}
              className={site.reel}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="200px"
              />
              <span className={site.caption}>
                {item.views} views · {item.likes} likes
              </span>
            </a>
          ))}
        </div>
      );

    default:
      return null;
  }
}

/** Title, facts and the full story of one project. Used by the page and the drawer. */
export default function ProjectStory({
  project,
  titleId,
}: {
  project: Project;
  titleId?: string;
}) {
  const links = projectLinks(project);
  const stack = formatStack(project.stack);
  const showLogo = project.logo && project.showLogoInModal !== false;

  return (
    <>
      <section className={`${site.section} ${site.enter}`}>
        <div className={site.projectTitleRow}>
          {showLogo && project.logo ? (
            <Image
              className={site.projectLogo}
              src={project.logo.src}
              alt=""
              width={project.logo.width}
              height={project.logo.height}
              sizes="48px"
            />
          ) : null}
          <h1 className={site.projectTitle} id={titleId}>{project.title}</h1>
        </div>
        <p className={site.projectLead}>{project.description}</p>

        <dl className={site.projectFacts}>
          {project.period ? (
            <div>
              <dt>When</dt>
              <dd>{formatPeriod(project.period)}</dd>
            </div>
          ) : null}
          {stack ? (
            <div>
              <dt>Made with</dt>
              <dd>{stack}</dd>
            </div>
          ) : null}
          {links.length ? (
            <div>
              <dt>Links</dt>
              <dd className={site.projectLinks}>
                {links.map((link) => (
                  <a
                    key={link.href}
                    className={site.link}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {formatLinkLabel(link)}
                  </a>
                ))}
                {project.repo ? (
                  <RepoStars repo={project.repo} className={site.rowStars} />
                ) : null}
              </dd>
            </div>
          ) : null}
        </dl>
      </section>

      <article className={`${site.story} ${site.enter}`}>
        {storyBlocks(project).map((block, index) => (
          <StoryBlock key={index} block={block} />
        ))}
      </article>
    </>
  );
}
