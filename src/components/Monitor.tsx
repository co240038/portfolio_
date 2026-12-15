import type { KeyboardEvent } from 'react'
import type { Project } from '../data/portfolio'

interface Props {
  project: Project
  onOpen: (el: HTMLElement) => void
}

/** A project rendered as a desktop monitor on the "wall". */
export default function Monitor({ project, onOpen }: Props) {
  const handleKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onOpen(e.currentTarget)
    }
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Open project: ${project.name}`}
      onClick={e => onOpen(e.currentTarget)}
      onKeyDown={handleKey}
      className="monitor-card group block w-full cursor-pointer text-left"
    >
      {/* monitor bezel */}
      <div className="monitor-bezel rounded-2xl border border-ink-800 bg-ink-900 p-2.5 shadow-[0_18px_40px_-18px_rgba(11,13,18,0.45)] transition-transform duration-300 group-hover:-translate-y-1 group-focus-visible:-translate-y-1 sm:p-3">
        {/* screen */}
        <div className="screen-texture animate-monitor-on relative aspect-[4/3] overflow-hidden rounded-lg bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950">
          {project.image ? (
            <img src={project.image} alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center p-5">
              <span className="font-display text-2xl font-semibold leading-tight text-ink-100 sm:text-3xl">
                {project.name}
              </span>
            </div>
          )}
          {/* glass glare */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />
          {/* status bar */}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-ink-950/90 to-transparent px-3 pb-2 pt-6">
            <span className="truncate text-[11px] font-medium tracking-wide text-ink-200">
              {project.name}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-400 animate-led-pulse" aria-hidden />
              <span className="text-[10px] uppercase tracking-widest text-ink-400">
                {project.badge ?? 'open'}
              </span>
            </span>
          </div>
        </div>
        {/* chin */}
        <div className="mt-2 flex items-center justify-between px-1">
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink-500">
            {project.year ?? ''}
          </span>
          <span className="mx-auto h-1 w-10 rounded-full bg-ink-700" aria-hidden />
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink-500">
            {project.tech.slice(0, 2).join(' · ')}
          </span>
        </div>
      </div>
      {/* caption under monitor */}
      <div className="mt-3 px-1">
        <p className="font-display text-sm font-semibold text-ink-900">{project.name}</p>
        <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-ink-500">{project.tagline}</p>
      </div>
    </div>
  )
}
