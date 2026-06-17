import { useState, useEffect } from 'react'

const links = ['Inicio', 'Sobre mí', 'Proyectos', 'Contacto']
const ids    = ['inicio', 'sobre-mi', 'proyectos', 'contacto']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-logo">Dev<span>Portfolio</span></div>

      <ul className={`nav-links${open ? ' open' : ''}`}>
        {links.map((l, i) => (
          <li key={l}>
            <a href={`#${ids[i]}`} onClick={() => setOpen(false)}>{l}</a>
          </li>
        ))}
      </ul>

      <button className="nav-toggle" onClick={() => setOpen(o => !o)}>
        {open ? '✕' : '☰'}
      </button>
    </nav>
  )
}
