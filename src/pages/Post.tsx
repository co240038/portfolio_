import { useParams, Link } from 'react-router-dom'
import { posts } from '../data/portfolio'

function renderContent(content: string) {
  return content.split('\n').map((line, i) => {
    if (line.startsWith('## '))
      return <h2 key={i} className="mt-8 mb-3 text-xl font-semibold text-ink-900">{line.slice(3)}</h2>
    if (line.startsWith('- '))
      return <li key={i} className="ml-5 list-disc text-justify text-ink-700">{line.slice(2)}</li>
    if (!line.trim()) return <div key={i} className="h-3" />
    return <p key={i} className="text-justify leading-relaxed text-ink-700">{line}</p>
  })
}

export default function Post() {
  const { slug } = useParams()
  const post = posts.find(p => p.slug === slug)
  if (!post) return <p className="text-ink-500">Post not found.</p>

  return (
    <article className="mx-auto max-w-2xl">
      <Link to="/blog" className="text-sm text-accent-700 hover:underline">← All posts</Link>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-900">{post.title}</h1>
      <div className="mt-2 flex items-center gap-3 text-xs text-ink-400">
        <time>{post.date}</time>
        {post.tags.map(t => <span key={t} className="rounded-full bg-ink-100 px-2 py-0.5">{t}</span>)}
      </div>
      <div className="mt-8 space-y-2">{renderContent(post.content)}</div>
    </article>
  )
}
