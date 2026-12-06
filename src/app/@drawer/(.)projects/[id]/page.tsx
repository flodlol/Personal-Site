import { notFound } from "next/navigation";
import Drawer from "../../../components/Drawer";
import ProjectStory from "../../../components/ProjectStory";
import { findProject } from "../../../content/projects";

/** A project clicked from the homepage opens here, in the side drawer. */
export default async function ProjectDrawer({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const project = findProject((await params).id);
  if (!project) notFound();

  const titleId = `project-${project.id}-title`;
  return (
    <Drawer labelledBy={titleId}>
      <ProjectStory project={project} titleId={titleId} />
    </Drawer>
  );
}
