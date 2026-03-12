import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useNavigate } from 'react-router-dom'

export function ResetPassword() {
  const [password,  setPassword]  = useState('')
  const [confirm,   setConfirm]   = useState('')
  const [loading,   setLoading]   = useState(false)
  const navigate = useNavigate()

  const handleReset = async () => {
    if (!password || !confirm) return alert('Completa todos los campos')
    if (password !== confirm)  return alert('Las contraseñas no coinciden')
    if (password.length < 6)   return alert('Mínimo 6 caracteres')

    setLoading(true)
    try {
      const { error } = await supabase.auth.updateUser({ password })
      if (error) throw error
      alert('✅ Contraseña actualizada correctamente')
      navigate('/login')
    } catch (err: any) {
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#111111',
    }}>
      <div style={{
        width: '100%',
        maxWidth: '420px',
        background: '#1e1e1e',
        borderRadius: '16px',
        padding: '2.5rem',
        border: '1px solid #2e2e2e',
        boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ margin: 0, fontSize: '1.8rem', color: '#f0f0f0' }}>
            🔑 Nueva contraseña
          </h1>
          <p style={{ margin: '0.5rem 0 0', color: '#888888', fontSize: '0.9rem' }}>
            Ingresa tu nueva contraseña
          </p>
        </div>

        <input
          type="password"
          placeholder="Nueva contraseña"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={{
            width: '100%', padding: '0.75rem 1rem', borderRadius: '8px',
            border: '1px solid #333333', background: '#2a2a2a', color: '#e0e0e0',
            fontSize: '1rem', marginBottom: '1rem', boxSizing: 'border-box',
          }}
        />
        <input
          type="password"
          placeholder="Confirmar contraseña"
          value={confirm}
          onChange={e => setConfirm(e.target.value)}
          style={{
            width: '100%', padding: '0.75rem 1rem', borderRadius: '8px',
            border: '1px solid #333333', background: '#2a2a2a', color: '#e0e0e0',
            fontSize: '1rem', marginBottom: '1.5rem', boxSizing: 'border-box',
          }}
        />

        <button
          onClick={handleReset}
          disabled={loading}
          style={{
            width: '100%', padding: '0.75rem', borderRadius: '8px',
            border: 'none', background: '#3a3a3a', color: '#ffffff',
            fontWeight: 700, fontSize: '0.95rem',
            cursor: loading ? 'not-allowed' : 'pointer',
          }}>
          {loading ? 'Actualizando...' : '🔒 Actualizar contraseña'}
        </button>
      </div>
    </div>
  )
}