import { site } from '../data/portfolio'
import { GithubIcon, LinkedinIcon, MailIcon } from '../components/icons'

export default function Contact() {
  return (
    <div className="mx-auto max-w-xl text-center">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Get in touch</h1>
      <p className="mt-3 text-justify text-slate-600">
        Interested in working together, have a question about a project, or just want to say hi?
      </p>
      <div className="mt-8 flex flex-col items-center gap-4">
        <a href={`mailto:${site.email}`}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700">
          <MailIcon className="h-4 w-4" /> {site.email}
        </a>
        <div className="flex gap-6 text-sm text-slate-600">
          <a href={site.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-slate-900">
            <GithubIcon className="h-4 w-4" /> GitHub
          </a>
          {site.linkedin && (
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-slate-900">
              <LinkedinIcon className="h-4 w-4" /> LinkedIn
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
