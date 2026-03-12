import { useState } from 'react'

interface Props {
  onCrear: (titulo: string, descripcion: string) => Promise<void>
}

export function TaskForm({ onCrear }: Props) {
  const [titulo,      setTitulo]      = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [submitting,  setSubmitting]  = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!titulo.trim()) return
    setSubmitting(true)
    try {
      await onCrear(titulo.trim(), descripcion.trim())
      setTitulo(''); setDescripcion('')
    } catch (err) { console.error(err) }
    finally { setSubmitting(false) }
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
      <h2 style={{ color: '#f0f0f0', marginBottom: '1rem' }}>Nueva Tarea</h2>

      <input
        type='text'
        placeholder='Título *'
        value={titulo}
        onChange={e => setTitulo(e.target.value)}
        required
        style={{
          width: '100%',
          padding: '0.75rem 1rem',
          borderRadius: '8px',
          border: '1px solid #333333',
          background: '#2a2a2a',
          color: '#e0e0e0',
          fontSize: '1rem',
          marginBottom: '0.75rem',
          boxSizing: 'border-box',
        }}
      />

      <textarea
        placeholder='Descripción (opcional)'
        value={descripcion}
        onChange={e => setDescripcion(e.target.value)}
        rows={3}
        style={{
          width: '100%',
          padding: '0.75rem 1rem',
          borderRadius: '8px',
          border: '1px solid #333333',
          background: '#2a2a2a',
          color: '#e0e0e0',
          fontSize: '1rem',
          marginBottom: '0.75rem',
          boxSizing: 'border-box',
          resize: 'vertical',
          fontFamily: 'inherit',
        }}
      />

      <button
        type='submit'
        disabled={submitting || !titulo.trim()}
        style={{
          padding: '0.75rem 1.5rem',
          borderRadius: '8px',
          border: 'none',
          background: submitting || !titulo.trim() ? '#2a2a2a' : '#3a3a3a',
          color: submitting || !titulo.trim() ? '#555555' : '#ffffff',
          fontWeight: 700,
          fontSize: '0.95rem',
          cursor: submitting || !titulo.trim() ? 'not-allowed' : 'pointer',
          transition: 'background 0.2s',
        }}>
        {submitting ? 'Guardando...' : '+ Agregar tarea'}
      </button>
    </form>
  )
}