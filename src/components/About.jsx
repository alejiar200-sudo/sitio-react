const skills = [
  { icon: '🌐', title: 'HTML & CSS',    desc: 'Maquetado semántico y diseño responsivo' },
  { icon: '⚡', title: 'JavaScript',    desc: 'ES6+, DOM, fetch, animaciones' },
  { icon: '⚛️', title: 'React',         desc: 'Componentes, hooks, estado y contexto' },
  { icon: '🔧', title: 'Git & GitHub',  desc: 'Control de versiones y colaboración' },
]

export default function About() {
  return (
    <section className="about" id="sobre-mi">
      <div className="container">
        <h2 className="section-title">Sobre mí</h2>
        <p className="section-desc">
          Soy desarrollador web apasionado por crear experiencias digitales atractivas y funcionales.
          Me especializo en front-end y tengo experiencia con tecnologías modernas.
        </p>
        <div className="skills-grid">
          {skills.map(s => (
            <div className="skill-card" key={s.title}>
              <span className="skill-icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
