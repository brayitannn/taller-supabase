import { useState } from 'react'
import { useAuthContext } from '../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'

export function Login() {
  const [email,       setEmail]       = useState('')
  const [password,    setPassword]    = useState('')
  const [loading,     setLoading]     = useState(false)
  const [recovering,  setRecovering]  = useState(false)
  const { signIn, signUp } = useAuthContext()
  const navigate = useNavigate()

  const handleAuth = async (type: 'login' | 'register') => {
    if (!email || !password) return
    setLoading(true)
    try {
      if (type === 'login') {
        await signIn(email, password)
        navigate('/')
      } else {
        await signUp(email, password)
        alert('✅ Revisa tu email y confirma tu cuenta antes de iniciar sesión')
      }
    } catch (err: any) {
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleRecovery = async () => {
    if (!email) return alert('Ingresa tu email primero')
    setRecovering(true)
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`
      })
      if (error) throw error
      alert('✅ Revisa tu email para restablecer tu contraseña')
    } catch (err: any) {
      alert(err.message)
    } finally {
      setRecovering(false)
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
            👋 Bienvenido a tus tareas
          </h1>
          <p style={{ margin: '0.5rem 0 0', color: '#888888', fontSize: '0.9rem' }}>
            Inicia sesión o crea tu cuenta
          </p>
        </div>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          style={{
            width: '100%',
            padding: '0.75rem 1rem',
            borderRadius: '8px',
            border: '1px solid #333333',
            background: '#2a2a2a',
            color: '#e0e0e0',
            fontSize: '1rem',
            marginBottom: '1rem',
            boxSizing: 'border-box',
          }}
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={{
            width: '100%',
            padding: '0.75rem 1rem',
            borderRadius: '8px',
            border: '1px solid #333333',
            background: '#2a2a2a',
            color: '#e0e0e0',
            fontSize: '1rem',
            marginBottom: '0.5rem',
            boxSizing: 'border-box',
          }}
        />

        {/* Recuperar contraseña */}
        <div style={{ textAlign: 'right', marginBottom: '1.5rem' }}>
          <button
            onClick={handleRecovery}
            disabled={recovering}
            style={{
              background: 'none',
              border: 'none',
              color: '#888888',
              fontSize: '0.85rem',
              cursor: 'pointer',
              padding: 0,
              textDecoration: 'underline',
            }}>
            {recovering ? 'Enviando...' : '¿Olvidaste tu contraseña?'}
          </button>
        </div>

        <button
          onClick={() => handleAuth('login')}
          disabled={loading}
          style={{
            width: '100%',
            padding: '0.75rem',
            borderRadius: '8px',
            border: 'none',
            background: '#3a3a3a',
            color: '#ffffff',
            fontWeight: 700,
            fontSize: '0.95rem',
            cursor: loading ? 'not-allowed' : 'pointer',
            transition: 'background 0.2s',
          }}>
          {loading ? 'Cargando...' : 'Iniciar Sesión'}
        </button>

        <p style={{ textAlign:'center', color:'#888888', fontSize:'0.9rem', margin:'1.5rem 0 0' }}>
          ¿No tienes cuenta?{' '}
          <Link to='/register' style={{ color:'#cccccc', fontWeight:700 }}>
            Regístrate aquí
          </Link>
        </p>
      </div>
    </div>
  )
}