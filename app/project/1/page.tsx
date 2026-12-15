import ProjectDetail from "../ProjectDetail";
import { projects } from "../projects";

export default function ProjectPage() {
  return <ProjectDetail project={projects[0]} />;
}
