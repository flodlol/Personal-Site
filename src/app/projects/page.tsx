import { permanentRedirect } from "next/navigation";

// Every project now lives on the homepage list; keep old links working.
export default function ProjectsPage() {
  permanentRedirect("/#things");
}
