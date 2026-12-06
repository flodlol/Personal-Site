import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import site from "../../../styles/pages/site.module.css";
import ProjectStory from "../../components/ProjectStory";
import { allProjects, findProject } from "../../content/projects";

export function generateStaticParams() {
  return allProjects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const project = findProject((await params).id);
  if (!project) return {};
  return {
    title: `${project.title} | Jonas Meuleman`,
    description: project.description,
  };
}

/** Full page, for direct visits. Clicks from the homepage open the drawer. */
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const project = findProject((await params).id);
  if (!project) notFound();

  return (
    <div className={site.page}>
      <header className={`${site.header} ${site.enter}`}>
        <Link className={site.back} href="/#projects">
          <span aria-hidden="true">←</span> Jonas Meuleman
        </Link>
      </header>

      <main>
        <ProjectStory project={project} />
      </main>

      <footer className={`${site.footer} ${site.enter}`}>
        <Link className={site.footerLink} href="/#projects">
          ← All projects
        </Link>
      </footer>
    </div>
  );
}
