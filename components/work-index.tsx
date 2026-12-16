import { projectIndexItems } from "@/data/projects"
import { ProjectIndex } from "./project-index"
import { ProjectArchive } from "./project-archive"

export function WorkIndex() {
  return <div className="site-shell section-space">
    <h1 className="section-heading">All projects</h1>
    <ProjectIndex items={projectIndexItems()} />
    <ProjectArchive expanded />
  </div>
}
