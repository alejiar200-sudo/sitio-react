import { useState, useEffect } from 'react'

const roles = ['Desarrollador Web', 'Frontend Developer', 'UI Enthusiast', 'JavaScript Lover']

export default function Hero() {
  const [text, setText] = useState('')
  const [roleIdx, setRoleIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIdx]
    const delay = deleting ? 60 : charIdx === current.length ? 1800 : 100

    const timer = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, charIdx + 1))
        if (charIdx + 1 === current.length) setDeleting(true)
        else setCharIdx(c => c + 1)
      } else {
        setText(current.slice(0, charIdx - 1))
        if (charIdx - 1 === 0) {
          setDeleting(false)
          setRoleIdx(r => (r + 1) % roles.length)
          setCharIdx(0)
        } else {
          setCharIdx(c => c - 1)
        }
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [charIdx, deleting, roleIdx])

  return (
    <section className="hero" id="inicio">
      <div className="hero-content">
        <p className="hero-subtitle">Hola, soy</p>
        <h1 className="hero-title">Alex Ramírez</h1>
        <p className="hero-role">{text}<span className="cursor">|</span></p>
        <div className="hero-buttons">
          <a href="#proyectos" className="btn btn-primary">Ver proyectos</a>
          <a href="#contacto" className="btn btn-outline">Contáctame</a>
        </div>
      </div>
      <div className="hero-avatar">
        <div className="avatar-circle">AR</div>
      </div>
    </section>
  )
}
