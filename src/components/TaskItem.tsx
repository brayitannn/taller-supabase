import { useState } from 'react'
import type { Tarea } from '../types/database'

interface Props {
  tarea:        Tarea
  onActualizar: (id: string, completada: boolean) => Promise<void>
  onEliminar:   (id: string) => Promise<void>
  onEditar:     (id: string, titulo: string, descripcion: string) => Promise<void>
}

export function TaskItem({ tarea, onActualizar, onEliminar, onEditar }: Props) {
  const [eliminando,  setEliminando]  = useState(false)
  const [editando,    setEditando]    = useState(false)
  const [titulo,      setTitulo]      = useState(tarea.titulo)
  const [descripcion, setDescripcion] = useState(tarea.descripcion ?? '')
  const [guardando,   setGuardando]   = useState(false)

  const handleEliminar = async () => {
    if (!confirm('¿Eliminar esta tarea?')) return
    setEliminando(true)
    await onEliminar(tarea.id)
  }

  const handleGuardar = async () => {
    if (!titulo.trim()) return
    setGuardando(true)
    await onEditar(tarea.id, titulo.trim(), descripcion.trim())
    setEditando(false)
    setGuardando(false)
  }

  const inputStyle = {
    width: '100%',
    padding: '0.4rem 0.6rem',
    borderRadius: '6px',
    border: '1px solid #333333',
    background: '#2a2a2a',
    color: '#e0e0e0',
    fontSize: '0.9rem',
    boxSizing: 'border-box' as const,
    marginBottom: '0.4rem',
  }

  return (
    <div style={{
      display: 'flex',
      gap: '1rem',
      alignItems: editando ? 'flex-start' : 'center',
      padding: '1rem',
      border: '1px solid #333333',
      borderRadius: '8px',
      marginBottom: '0.5rem',
      opacity: eliminando ? 0.5 : 1,
      background: '#1e1e1e',
    }}>
      <input
        type='checkbox'
        checked={tarea.completada}
        onChange={() => onActualizar(tarea.id, !tarea.completada)}
        style={{ marginTop: editando ? '0.3rem' : 0 }}
      />

      <div style={{ flex: 1 }}>
        {editando ? (
          <>
            <input
              type='text'
              value={titulo}
              onChange={e => setTitulo(e.target.value)}
              style={inputStyle}
            />
            <textarea
              value={descripcion}
              onChange={e => setDescripcion(e.target.value)}
              placeholder='Descripción (opcional)'
              rows={2}
              style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }}
            />
          </>
        ) : (
          <>
            <strong style={{
              textDecoration: tarea.completada ? 'line-through' : 'none',
              color: tarea.completada ? '#555555' : '#e0e0e0'
            }}>
              {tarea.titulo}
            </strong>
            {tarea.descripcion && (
              <p style={{ margin: 0, color: '#888888', fontSize: '0.9rem' }}>
                {tarea.descripcion}
              </p>
            )}
          </>
        )}
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
        {editando ? (
          <>
            <button
              onClick={handleGuardar}
              disabled={guardando}
              style={{ color: '#10b981', cursor: 'pointer', background: 'none', border: 'none', fontWeight: 700 }}>
              {guardando ? '...' : '✅ Guardar'}
            </button>
            <button
              onClick={() => { setEditando(false); setTitulo(tarea.titulo); setDescripcion(tarea.descripcion ?? '') }}
              style={{ color: '#888888', cursor: 'pointer', background: 'none', border: 'none' }}>
              ✖ Cancelar
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setEditando(true)}
              style={{ color: '#aaaaaa', cursor: 'pointer', background: 'none', border: 'none' }}>
              ✏️ Editar
            </button>
            <button
              onClick={handleEliminar}
              disabled={eliminando}
              style={{ color: 'red', cursor: 'pointer', background: 'none', border: 'none' }}>
              🗑️ Eliminar
            </button>
          </>
        )}
      </div>
    </div>
  )
}