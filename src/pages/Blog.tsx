import { Link } from 'react-router-dom'
import { posts } from '../data/portfolio'

export default function Blog() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Blog</h1>
      <p className="mt-2 text-slate-600">Notes on building, debugging, and learning.</p>
      <div className="mt-8 space-y-5">
        {posts.map(p => (
          <Link key={p.slug} to={`/blog/${p.slug}`}
            className="block rounded-xl border border-slate-200 p-6 transition hover:border-blue-300">
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <time>{p.date}</time>
              {p.tags.map(t => (
                <span key={t} className="rounded-full bg-slate-100 px-2 py-0.5">{t}</span>
              ))}
            </div>
            <h2 className="mt-2 text-xl font-semibold text-slate-900">{p.title}</h2>
            <p className="mt-2 text-sm text-justify text-slate-600">{p.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
