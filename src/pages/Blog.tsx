import { Link } from 'react-router-dom'
import { posts } from '../data/portfolio'

export default function Blog() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold tracking-tight text-ink-900">Blog</h1>
      <p className="mt-2 text-ink-600">Notes on building, debugging, and learning.</p>
      <div className="mt-8 space-y-5">
        {posts.map(p => (
          <Link key={p.slug} to={`/blog/${p.slug}`}
            className="block rounded-xl border border-ink-200 p-6 transition hover:border-accent-300">
            <div className="flex items-center gap-3 text-xs text-ink-400">
              <time>{p.date}</time>
              {p.tags.map(t => (
                <span key={t} className="rounded-full bg-ink-100 px-2 py-0.5">{t}</span>
              ))}
            </div>
            <h2 className="mt-2 text-xl font-semibold text-ink-900">{p.title}</h2>
            <p className="mt-2 text-sm text-justify text-ink-600">{p.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
