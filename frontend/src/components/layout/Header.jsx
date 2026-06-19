import { NavLink } from 'react-router-dom'
import { useState } from 'react'

const navLinks = [
  { to: '/tabela', label: 'Tabela' },
  { to: '/grupos', label: 'Grupos' },
  { to: '/elencos', label: 'Elencos' },
  { to: '/escalacao', label: 'Brasil' },
  { to: '/bolao', label: 'Bolão' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-copa-dark/95 backdrop-blur border-b border-copa-border">
      <nav className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <NavLink to="/" className="font-display text-2xl text-copa-yellow tracking-widest">
          COPA 2026
        </NavLink>

        {/* Desktop nav */}
        <ul className="hidden md:flex gap-6">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  isActive
                    ? 'text-copa-green font-semibold border-b-2 border-copa-green pb-1'
                    : 'text-gray-400 hover:text-white transition-colors'
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-gray-400 hover:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-copa-border bg-copa-card">
          <ul className="px-4 py-3 flex flex-col gap-3">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    isActive ? 'text-copa-green font-semibold' : 'text-gray-400'
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
