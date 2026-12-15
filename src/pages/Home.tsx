import { Link } from 'react-router-dom'
import { about, projects, posts, site } from '../data/portfolio'
import ProjectCard from '../components/ProjectCard'

export default function Home() {
  const featured = projects.filter(p => p.featured)
  const latest = posts.slice(0, 3)

  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="pt-8">
        <p className="text-sm font-medium uppercase tracking-wider text-blue-700">{site.location}</p>
        <h1 className="mt-2 max-w-2xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Hi, I'm {site.name}.
        </h1>
        <p className="mt-4 max-w-xl text-lg text-justify text-slate-600">{about.headline}</p>
        <div className="mt-6 flex gap-3">
          <Link to="/projects" className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700">
            View projects
          </Link>
          <Link to="/contact" className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
            Get in touch
          </Link>
        </div>
      </section>

      {/* Featured projects */}
      <section>
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Selected work</h2>
          <Link to="/projects" className="text-sm text-blue-700 hover:underline">All projects →</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {featured.map(p => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </section>

      {/* Latest posts */}
      <section>
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Latest writing</h2>
          <Link to="/blog" className="text-sm text-blue-700 hover:underline">All posts →</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {latest.map(p => (
            <Link key={p.slug} to={`/blog/${p.slug}`}
              className="rounded-xl border border-slate-200 p-5 transition hover:border-blue-300">
              <p className="text-xs text-slate-400">{p.date}</p>
              <h3 className="mt-1 font-semibold text-slate-900">{p.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm text-justify text-slate-600">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
