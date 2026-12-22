import type { ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo from '../components/ui/Logo'
import { appNavItems } from '../data/navigation'

type AppLayoutProps = {
  children: ReactNode
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-backwater-50 to-cream">
      <header className="sticky top-0 z-40 border-b border-white/60 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Logo />
          <nav className="hidden items-center gap-2 md:flex" aria-label="Main navigation">
            {appNavItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 font-extrabold transition ${
                    isActive
                      ? 'bg-backwater-900 text-white'
                      : 'text-backwater-900 hover:bg-backwater-100'
                  }`
                }
              >
                {item.icon} {item.label}
              </NavLink>
            ))}
          </nav>
          <Link
            to="/"
            className="rounded-full bg-black px-4 py-2 text-sm font-extrabold text-white transition hover:bg-ink"
          >
            Leave preview
          </Link>
        </div>

        <nav
          className="flex gap-2 overflow-x-auto border-t border-white/60 px-4 py-2 md:hidden"
          aria-label="Mobile navigation"
        >
          {appNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `shrink-0 rounded-full px-4 py-2 font-extrabold transition ${
                  isActive ? 'bg-backwater-900 text-white' : 'bg-backwater-100 text-backwater-900'
                }`
              }
            >
              {item.icon} {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  )
}
