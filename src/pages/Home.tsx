import { Link } from 'react-router-dom'
import { about, projects, posts, site } from '../data/portfolio'
import ProjectCard from '../components/ProjectCard'
import Reveal from '../components/Reveal'

export default function Home() {
  const featured = projects.filter(p => p.featured)
  const latest = posts.slice(0, 3)

  return (
    <div className="space-y-20">
      {/* Hero */}
      <section className="relative overflow-hidden pt-10 pb-4">
        {/* faint grid backdrop */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.5]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(11,13,18,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,13,18,0.045) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse 90% 80% at 50% 0%, black 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 90% 80% at 50% 0%, black 30%, transparent 75%)',
          }} />
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-600">
            {site.location}
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-bold leading-[1.05] tracking-tight text-ink-950 sm:text-6xl">
            Hi, I'm {site.name.split(' ')[0]}.
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-5 max-w-xl text-lg text-justify leading-relaxed text-ink-600">
            {about.headline}
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/projects"
              className="rounded-lg bg-ink-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-600">
              Explore projects
            </Link>
            <Link to="/contact"
              className="rounded-lg border border-ink-300 px-6 py-3 text-sm font-semibold text-ink-800 transition hover:border-ink-500 hover:bg-ink-50">
              Get in touch
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Featured projects */}
      <section>
        <Reveal>
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-600">Selected work</p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink-950 sm:text-3xl">
                Projects
              </h2>
            </div>
            <Link to="/projects" className="text-sm font-medium text-accent-600 hover:text-accent-700">
              View the monitor wall →
            </Link>
          </div>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 90}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Latest posts */}
      <section>
        <Reveal>
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-600">Writing</p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink-950 sm:text-3xl">
                Latest posts
              </h2>
            </div>
            <Link to="/blog" className="text-sm font-medium text-accent-600 hover:text-accent-700">
              All posts →
            </Link>
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-3">
          {latest.map((p, i) => (
            <Reveal key={p.slug} delay={i * 90}>
              <Link to={`/blog/${p.slug}`}
                className="block h-full rounded-xl border border-ink-200 bg-white p-5 transition hover:border-accent-300 hover:shadow-sm">
                <p className="text-xs text-ink-400">{p.date}</p>
                <h3 className="mt-1.5 font-display text-base font-semibold text-ink-950">{p.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm text-justify leading-relaxed text-ink-600">{p.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
