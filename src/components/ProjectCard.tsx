import { ExternalIcon, GithubIcon } from './icons'
import type { Project } from '../data/portfolio'

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-blue-300 hover:shadow-sm">
      {project.image && (
        <img src={project.image} alt={project.name}
          className="h-44 w-full object-cover object-top" loading="lazy" />
      )}
      <div className="flex flex-1 flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold text-slate-900">{project.name}</h3>
        <div className="flex shrink-0 items-center gap-2">
          {project.badge && (
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">{project.badge}</span>
          )}
          {project.year && <span className="text-xs text-slate-400">{project.year}</span>}
        </div>
      </div>
      <p className="mt-1 text-sm font-medium text-blue-700">{project.tagline}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-justify text-slate-600">{project.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tech.map(t => (
          <span key={t} className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600">{t}</span>
        ))}
      </div>
      <div className="mt-4 flex gap-3 text-sm">
        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900">
            <GithubIcon className="h-4 w-4" /> Code
          </a>
        )}
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-blue-700 hover:underline">
            {project.demo.includes('release') ? 'Download' : 'Live demo'} <ExternalIcon className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
      </div>
    </div>
  )
}
