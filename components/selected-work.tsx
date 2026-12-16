import { homeProjects } from "@/data/projects"
import { FeaturedStage } from "./featured-stage"

export function SelectedWork() {
  const items = homeProjects().slice(0, 4).map(({ slug, title, tags, hero, mobileHero, role, status, stack, stackConfirmed, oneLiner, outcome }) => ({
    slug, title, tags, hero, mobileHero, role, status, stack: stackConfirmed ? stack : [], oneLiner, outcome,
  }))
  return <FeaturedStage projects={items} />
}
