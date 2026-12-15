import { NavLink, Outlet } from 'react-router-dom'
import { site } from '../data/portfolio'
import { GithubIcon, LinkedinIcon, MailIcon } from '../components/icons'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <header className="sticky top-0 z-10 border-b border-slate-200/70 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <NavLink to="/" className="text-lg font-bold tracking-tight text-slate-900">
            {site.name}
          </NavLink>
          <nav className="flex items-center gap-5 text-sm">
            {links.map(l => (
              <NavLink key={l.to} to={l.to} end={l.end}
                className={({ isActive }) =>
                  isActive ? 'font-medium text-blue-700' : 'text-slate-600 hover:text-slate-900'}>
                {l.label}
              </NavLink>
            ))}
            <a href={site.github} target="_blank" rel="noreferrer"
              className="text-slate-500 hover:text-slate-900" aria-label="GitHub">
              <GithubIcon className="h-5 w-5" />
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-6 text-sm text-slate-500">
          <div className="flex gap-4">
            <a href={site.github} target="_blank" rel="noreferrer" className="hover:text-slate-900"><GithubIcon className="h-5 w-5" /></a>
            {site.linkedin && <a href={site.linkedin} target="_blank" rel="noreferrer" className="hover:text-slate-900"><LinkedinIcon className="h-5 w-5" /></a>}
            <a href={`mailto:${site.email}`} className="hover:text-slate-900"><MailIcon className="h-5 w-5" /></a>
          </div>
          <p>© {new Date().getFullYear()} {site.name} · Built with React + Vite</p>
        </div>
      </footer>
    </div>
  )
}
