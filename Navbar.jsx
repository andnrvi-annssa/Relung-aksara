import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X, Moon, Sun, Bookmark } from 'lucide-react'
import { useTheme } from '../hooks/useTheme.jsx'
import { useBookmarks } from '../hooks/useBookmarks.jsx'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/tentang', label: 'Tentang Penulis' },
  { to: '/puisi', label: 'Puisi' },
  { to: '/cerita-pendek', label: 'Cerita Pendek' },
  { to: '/arsip', label: 'Arsip Karya' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { theme, toggle } = useTheme()
  const { ids } = useBookmarks()
  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="brand" aria-label="Relung Aksara, ke beranda">
          <span className="brand__mark" aria-hidden="true">R</span>
          <span className="brand__text">RELUNG AKSARA</span>
        </Link>
        <nav className={`navbar__links ${open ? 'is-open' : ''}`} aria-label="Navigasi utama">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => (isActive ? 'active' : '')}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="navbar__tools">
          <Link to="/simpan" className="icon-btn" aria-label={`Karya tersimpan (${ids.length})`} title="Karya tersimpan">
            <Bookmark size={18} />
            {ids.length > 0 && <span className="badge">{ids.length}</span>}
          </Link>
          <button className="icon-btn" onClick={toggle} aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="icon-btn menu-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Buka menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}
