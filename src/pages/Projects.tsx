import { projects } from '../data/portfolio'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Projects</h1>
      <p className="mt-2 text-justify text-slate-600">Things I've built, broken, and learned from.</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {projects.map(p => <ProjectCard key={p.slug} project={p} />)}
      </div>
    </div>
  )
}
