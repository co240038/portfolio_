import { about, site } from '../data/portfolio'
import { GithubIcon, LinkedinIcon, MailIcon } from '../components/icons'

export default function About() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">About</h1>
      <p className="mt-6 text-lg font-medium text-slate-800">{about.headline}</p>
      {about.bio.map((p, i) => (
        <p key={i} className="mt-4 text-justify leading-relaxed text-slate-600">{p}</p>
      ))}

      <h2 className="mt-10 text-sm font-semibold uppercase tracking-wider text-slate-500">Skills & tools</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {about.skills.map(s => (
          <span key={s} className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700">{s}</span>
        ))}
      </div>

      <h2 className="mt-10 text-sm font-semibold uppercase tracking-wider text-slate-500">Elsewhere</h2>
      <div className="mt-3 flex gap-4 text-slate-600">
        <a href={site.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-slate-900"><GithubIcon className="h-5 w-5" /> GitHub</a>
        {site.linkedin && <a href={site.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-slate-900"><LinkedinIcon className="h-5 w-5" /> LinkedIn</a>}
        <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-slate-900"><MailIcon className="h-5 w-5" /> Email</a>
      </div>
    </div>
  )
}
