import Link from "next/link";
import site from "../../styles/pages/site.module.css";
import type { Project } from "../content/projects";
import { formatStack, formatYears } from "../lib/project-format";
import RepoStars from "./RepoStars";

/** The homepage list. Each project links to its own page. */
export default function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className={site.rows}>
      {projects.map((project) => (
        <li
          key={project.id}
          className={site.row}
        >
          <Link
            className={site.rowMain}
            href={`/projects/${project.id}`}
            scroll={false}
          >
            <span className={site.rowTitle}>{project.title}</span>
            <span className={site.rowNote}>{project.summary}</span>
          </Link>
          {/* The hover card: the longer description, and a click opens the project. */}
          <Link
            className={site.rowTip}
            href={`/projects/${project.id}`}
            scroll={false}
            aria-hidden="true"
            tabIndex={-1}
          >
            <strong>{project.title}</strong>
            {project.description || project.summary}
            <span className={site.rowTipFoot}>
              <span className={site.rowTipStack}>{formatStack(project.stack)}</span>
              <span className={site.rowTipMore}>See the full story →</span>
            </span>
          </Link>
          <span className={site.rowMeta}>
            {project.repo ? (
              <RepoStars repo={project.repo} className={site.rowStars} />
            ) : null}
            <span className={site.rowYear}>{formatYears(project.period)}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
