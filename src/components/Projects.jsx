import { useEffect, useRef } from 'react'

const projects = [
  { emoji:'🌦️', bg:'linear-gradient(135deg,#1a1a3e,#2d2d6b)', title:'App del Clima',     desc:'Consulta el clima en tiempo real usando la API de OpenWeatherMap.',       tags:['JavaScript','API REST','CSS'] },
  { emoji:'✅', bg:'linear-gradient(135deg,#1a3e1a,#2d6b2d)', title:'Task Manager',      desc:'Gestor de tareas con drag & drop, filtros y persistencia en localStorage.', tags:['HTML','CSS','JavaScript'] },
  { emoji:'🎵', bg:'linear-gradient(135deg,#3e1a2d,#6b2d50)', title:'Music Player',      desc:'Reproductor de música con visualizador de ondas usando la Web Audio API.',  tags:['JavaScript','Web Audio','Canvas'] },
  { emoji:'🛒', bg:'linear-gradient(135deg,#3e2d1a,#6b4a2d)', title:'E-Commerce UI',    desc:'Interfaz de tienda en línea con carrito, filtros y animaciones fluidas.',   tags:['HTML','CSS Grid','JS'] },
  { emoji:'📊', bg:'linear-gradient(135deg,#1a2d3e,#2d4a6b)', title:'Dashboard Stats',  desc:'Panel de estadísticas con gráficas generadas con Canvas.',                  tags:['JavaScript','Canvas','Fetch'] },
  { emoji:'🎮', bg:'linear-gradient(135deg,#2d1a3e,#50286b)', title:'Snake Game',        desc:'Clásico juego de la serpiente implementado con Canvas y teclado.',          tags:['JavaScript','Canvas','Game'] },
]

function ProjectCard({ project }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '1'
          el.style.transform = 'translateY(0)'
          obs.unobserve(el)
        }
      },
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="project-card"
      style={{ opacity: 0, transform: 'translateY(30px)', transition: 'opacity .5s ease, transform .5s ease' }}
    >
      <div className="project-thumb" style={{ background: project.bg }}>{project.emoji}</div>
      <div className="project-body">
        <h3>{project.title}</h3>
        <p>{project.desc}</p>
        <div className="project-tags">
          {project.tags.map(t => <span className="tag" key={t}>{t}</span>)}
        </div>
        <div className="project-links">
          <a href="#">Demo ↗</a>
          <a href="#">Código</a>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section className="projects" id="proyectos">
      <div className="container">
        <h2 className="section-title">Proyectos</h2>
        <div className="projects-grid">
          {projects.map(p => <ProjectCard key={p.title} project={p} />)}
        </div>
      </div>
    </section>
  )
}
