import { Link, useRouterState } from '@tanstack/react-router'
import { navItems } from '../data'

export function SiteHeader() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })

  return (
    <header className="bg-surface/90  backdrop-blur-md docked full-width top-0 sticky z-50 border-b border-outline-variant/30 shadow-sm transition-all duration-300" id="main-header">
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
        <Link className="font-display-lg text-headline-md text-primary dark:text-primary-fixed tracking-tight flex items-center gap-2 group" to="/">
          <span className="material-symbols-outlined text-[28px] text-secondary group-hover:rotate-12 transition-transform duration-300">
            explore
          </span>
          Voyage
        </Link>

        <nav className="hidden md:flex items-center gap-8 font-label-md text-label-md">
          {navItems.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(item.href.replace(/\/#.*$/, ''))

            return (
              <Link
                key={item.href}
                to={item.href}
                className={
                  active
                    ? 'text-secondary dark:text-secondary-fixed-dim border-b-2 border-secondary pb-1 hover:text-secondary transition-colors duration-200 Active: opacity-80 scale-95 transition-all'
                    : 'text-on-surface-variant dark:text-surface-variant hover:text-secondary transition-colors duration-200'
                }
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a className="font-label-md text-label-md text-primary hover:text-secondary transition-colors px-4 py-2" href="#">
            Sign In
          </a>
          <a style={{color: 'white'}} className="font-label-md text-label-md bg-primary px-6 py-3 rounded-xl hover:bg-primary transition-colors shadow-ambient" href="#">
            Register
          </a>
        </div>

        <button className="md:hidden text-primary p-2" type="button" aria-label="Open menu">
          <span className="material-symbols-outlined text-[28px]">menu</span>
        </button>
      </div>
    </header>
  )
}
