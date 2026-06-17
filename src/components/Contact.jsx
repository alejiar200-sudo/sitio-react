import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' })
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    setSending(true)
    setTimeout(() => {
      setStatus('¡Mensaje enviado! Te responderé pronto.')
      setForm({ nombre: '', email: '', mensaje: '' })
      setSending(false)
      setTimeout(() => setStatus(''), 4000)
    }, 1500)
  }

  return (
    <section className="contact" id="contacto">
      <div className="container">
        <h2 className="section-title">Contacto</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              name="nombre" value={form.nombre}
              onChange={handleChange}
              placeholder="Tu nombre" required
            />
          </div>
          <div className="form-group">
            <input
              name="email" type="email" value={form.email}
              onChange={handleChange}
              placeholder="Tu correo" required
            />
          </div>
          <div className="form-group">
            <textarea
              name="mensaje" rows={5} value={form.mensaje}
              onChange={handleChange}
              placeholder="Tu mensaje" required
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={sending}>
            {sending ? 'Enviando...' : 'Enviar mensaje'}
          </button>
          {status && <p className="form-status">{status}</p>}
        </form>
      </div>
    </section>
  )
}
