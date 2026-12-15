import { useCallback, useRef, useState } from 'react'
import { projects, type Project } from '../data/portfolio'

import Monitor from '../components/Monitor'
import ProjectViewer from '../components/ProjectViewer'

interface ViewerState {
  project: Project
  rect: DOMRect
}

export default function Projects() {
  const [viewer, setViewer] = useState<ViewerState | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  const openProject = useCallback((project: Project, button: HTMLElement) => {
    const bezel = button.querySelector('.monitor-bezel') as HTMLElement | null
    const rect = (bezel ?? button).getBoundingClientRect()
    triggerRef.current = button
    setViewer({ project, rect })
  }, [])

  const closeViewer = useCallback(() => {
    setViewer(null)
    // return focus to the monitor that opened the viewer
    requestAnimationFrame(() => triggerRef.current?.focus())
  }, [])

  return (
    <div>
      <header className="mb-10 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-600">Work</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl">
          Projects
        </h1>
        <p className="mt-3 text-justify leading-relaxed text-ink-600">
          Each project is a monitor on the wall. The metaphor keeps the whole
          collection scannable at a glance, and opening one feels like sitting
          down at a machine rather than reading another list item. Click or
          press Enter on any monitor to look inside.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map(p => (
          <Monitor
            key={p.slug}
            project={p}
            onOpen={el => openProject(p, el)}
          />
        ))}
      </div>

      {viewer && (
        <ProjectViewer
          project={viewer.project}
          originRect={viewer.rect}
          onClose={closeViewer}
        />
      )}
    </div>
  )
}
