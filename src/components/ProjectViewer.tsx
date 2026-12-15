import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { Project } from '../data/portfolio'
import { ExternalIcon, GithubIcon } from './icons'

interface Props {
  project: Project
  originRect: DOMRect
  onClose: () => void
}

interface Rect { top: number; left: number; width: number; height: number }

function targetRect(): Rect {
  const vw = window.innerWidth
  const vh = window.innerHeight
  const w = Math.min(vw * 0.92, 1020)
  const h = Math.min(vh * 0.86, 720)
  return {
    width: w,
    height: h,
    left: (vw - w) / 2,
    top: (vh - h) / 2,
  }
}

const toStyle = (r: Rect) => ({
  top: r.top, left: r.left, width: r.width, height: r.height,
})

/**
 * FLIP zoom: mounts exactly over the clicked monitor, then transitions to a
 * centered "workstation" rect. Content fades in once the zoom lands.
 */
export default function ProjectViewer({ project, originRect, onClose }: Props) {
  const [phase, setPhase] = useState<'enter' | 'open' | 'closing'>('enter')
  const [contentOn, setContentOn] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const monitorRef = useRef<HTMLDivElement>(null)

  const origin: Rect = {
    top: originRect.top, left: originRect.left,
    width: originRect.width, height: originRect.height,
  }
  const open = targetRect()

  // enter: paint at origin, then flip to target
  useLayoutEffect(() => {
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setPhase('open'))
    })
    return () => cancelAnimationFrame(id)
  }, [])

  // focus management + escape
  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // content fades in after zoom settles
  useEffect(() => {
    if (phase === 'open') {
      const t = setTimeout(() => setContentOn(true), 350)
      return () => clearTimeout(t)
    }
  }, [phase])

  const handleClose = () => {
    setPhase('closing')
    setContentOn(false)
    setTimeout(onClose, 480)
  }

  const rect = phase === 'open' ? open : origin
  const rounded = phase === 'open' ? 'rounded-2xl' : 'rounded-2xl'

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true"
      aria-label={`Project details: ${project.name}`}>
      {/* backdrop */}
      <div
        className={`absolute inset-0 bg-ink-950/60 backdrop-blur-[2px] transition-opacity duration-500 ${
          phase === 'open' ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={handleClose}
      />

      {/* the monitor itself */}
      <div
        ref={monitorRef}
        className={`absolute border border-ink-800 bg-ink-900 p-2.5 shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-3 ${rounded}`}
        style={toStyle(rect)}
      >
        {/* screen */}
        <div className="screen-texture relative h-full w-full overflow-hidden rounded-lg bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950">
          {/* content layer */}
          <div
            className={`absolute inset-0 flex flex-col transition-opacity duration-300 ${
              contentOn ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-accent-300">
                  {project.badge ?? 'Project'}{project.year ? ` · ${project.year}` : ''}
                </p>
                <h2 className="mt-1 font-display text-xl font-semibold text-white sm:text-2xl">
                  {project.name}
                </h2>
                <p className="mt-0.5 text-sm text-ink-300">{project.tagline}</p>
              </div>
              <button
                ref={closeRef}
                onClick={handleClose}
                className="shrink-0 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-ink-200 transition hover:border-white/40 hover:text-white"
              >
                ← All projects
              </button>
            </div>

            {/* body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7">
              <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
                <div>
                  <p className="text-sm leading-relaxed text-ink-200">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map(t => (
                      <span key={t} className="rounded-full border border-white/15 px-3 py-1 text-xs text-ink-200">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-4 text-sm">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-accent-300 hover:text-accent-200">
                        <GithubIcon className="h-4 w-4" /> Source
                      </a>
                    )}
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-accent-300 hover:text-accent-200">
                        {project.demo.includes('release') ? 'Download' : 'Live demo'}
                        <ExternalIcon className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
                {project.image && (
                  <figure className="overflow-hidden rounded-lg border border-white/10">
                    <img src={project.image} alt={`Screenshot of ${project.name}`}
                      className="h-full w-full object-cover object-top" />
                  </figure>
                )}
              </div>
            </div>

            {/* footer note */}
            <div className="border-t border-white/10 px-5 py-3 sm:px-7">
              <p className="text-[11px] leading-relaxed text-ink-400">
                Design note: projects are shown as monitors so the wall stays scannable —
                opening one should feel like sitting down at a machine, not reading a list.
              </p>
            </div>
          </div>
        </div>
        {/* chin */}
        <div className="mt-2 flex items-center justify-center">
          <span className="h-1 w-12 rounded-full bg-ink-700" aria-hidden />
        </div>
      </div>
    </div>
  )
}
