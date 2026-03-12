import { useState, useEffect, useRef } from 'react'
import { useChat }        from '../hooks/useChat'
import { usePresence }    from '../hooks/usePresence'
import { useAuthContext } from '../context/AuthContext'

export function ChatBox() {
  const { user }                    = useAuthContext()
  const { onlineUsers }             = usePresence('sala-principal')
  const [abierto,      setAbierto]  = useState(false)
  const [texto,        setTexto]    = useState('')
  const [destinatario, setDestinatario] = useState<'todos' | string>('todos')
  const bottomRef                   = useRef<HTMLDivElement>(null)

  // sala dinámica: global o privada entre dos usuarios (IDs ordenados)
  const sala = destinatario === 'todos'
  ? 'chat-global'
  : (() => {
      const ids = [user?.id ?? '', destinatario].sort()
      return `dm-${ids[0]}-${ids[1]}`
    })()

  const { mensajes, enviarMensaje } = useChat(sala)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [mensajes])

  const handleEnviar = async () => {
    if (!texto.trim() || !user) return
    await enviarMensaje(texto.trim(), user.email ?? 'Anónimo')
    setTexto('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleEnviar() }
  }

  // usuarios en línea excepto yo mismo
  const otrosUsuarios = onlineUsers.filter(u => u.userId !== user?.id)

  const labelDestinatario = destinatario === 'todos'
    ? '🌐 Todos'
    : `🔒 ${onlineUsers.find(u => u.userId === destinatario)?.email ?? 'DM'}`

  return (
    <div style={{ position:'fixed', bottom:'1.5rem', right:'1.5rem', zIndex:999 }}>

      {abierto && (
        <div style={{
          width: '320px', height: '460px', background: '#1e1e1e',
          border: '1px solid #333333', borderRadius: '16px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
          display: 'flex', flexDirection: 'column',
          marginBottom: '0.75rem', overflow: 'hidden',
        }}>

          {/* ── Header ── */}
          <div style={{ padding:'0.75rem 1rem', background:'#2a2a2a',
            borderBottom:'1px solid #333333', display:'flex',
            justifyContent:'space-between', alignItems:'center' }}>
            <span style={{ color:'#e0e0e0', fontWeight:700, fontSize:'0.95rem' }}>
              💬 Chat en línea
            </span>
            <button onClick={() => setAbierto(false)}
              style={{ background:'none', border:'none', color:'#888888',
                cursor:'pointer', fontSize:'1rem', padding:0 }}>✖</button>
          </div>

          {/* ── Selector de destinatario ── */}
          <div style={{ padding:'0.5rem 0.75rem', background:'#252525',
            borderBottom:'1px solid #333333', display:'flex',
            gap:'0.4rem', flexWrap:'wrap', alignItems:'center' }}>
            <span style={{ color:'#888888', fontSize:'0.75rem', marginRight:'0.25rem' }}>Para:</span>

            {/* Botón "Todos" */}
            <button
              onClick={() => setDestinatario('todos')}
              style={{
                padding:'0.25rem 0.6rem', borderRadius:'999px', border:'none',
                fontSize:'0.75rem', cursor:'pointer', fontWeight:600,
                background: destinatario === 'todos' ? '#3a3a3a' : '#1e1e1e',
                color:      destinatario === 'todos' ? '#ffffff'  : '#888888',
              }}>
              🌐 Todos
            </button>

            {/* Un botón por cada usuario en línea */}
            {otrosUsuarios.length === 0
              ? <span style={{ color:'#555555', fontSize:'0.75rem' }}>Sin otros usuarios</span>
              : otrosUsuarios.map(u => (
                  <button key={u.userId}
                    onClick={() => setDestinatario(u.userId)}
                    style={{
                      padding:'0.25rem 0.6rem', borderRadius:'999px', border:'none',
                      fontSize:'0.75rem', cursor:'pointer', fontWeight:600,
                      background: destinatario === u.userId ? '#3a3a3a' : '#1e1e1e',
                      color:      destinatario === u.userId ? '#10b981'  : '#888888',
                    }}>
                    🔒 {u.email?.split('@')[0]}
                  </button>
                ))
            }
          </div>

          {/* ── Label sala activa ── */}
          <div style={{ padding:'0.3rem 0.75rem', background:'#1a1a1a',
            borderBottom:'1px solid #2a2a2a' }}>
            <span style={{ color:'#555555', fontSize:'0.72rem' }}>
              {destinatario === 'todos' ? '🌐 Chat global' : `🔒 Conversación privada · ${labelDestinatario}`}
            </span>
          </div>

          {/* ── Mensajes ── */}
          <div style={{ flex:1, overflowY:'auto', padding:'0.75rem',
            display:'flex', flexDirection:'column', gap:'0.5rem' }}>
            {mensajes.length === 0
              ? <p style={{ color:'#555555', textAlign:'center',
                  fontSize:'0.85rem', margin:'auto' }}>
                  Sin mensajes aún 👋
                </p>
              : mensajes.map(m => {
                  const esMio = m.usuario === (user?.email ?? 'Anónimo')
                  return (
                    <div key={m.id} style={{ alignSelf: esMio ? 'flex-end' : 'flex-start', maxWidth:'80%' }}>
                      {!esMio && (
                        <span style={{ fontSize:'0.7rem', color:'#888888',
                          marginBottom:'2px', display:'block' }}>
                          {m.usuario}
                        </span>
                      )}
                      <div style={{
                        background: esMio ? '#3a3a3a' : '#2a2a2a',
                        border: `1px solid ${esMio ? '#555555' : '#333333'}`,
                        borderRadius: esMio ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                        padding:'0.5rem 0.75rem', color:'#e0e0e0', fontSize:'0.9rem',
                      }}>
                        {m.texto}
                      </div>
                      <span style={{ fontSize:'0.7rem', color:'#555555',
                        textAlign: esMio ? 'right' : 'left',
                        display:'block', marginTop:'2px' }}>
                        {m.hora}
                      </span>
                    </div>
                  )
                })
            }
            <div ref={bottomRef} />
          </div>

          {/* ── Input ── */}
          <div style={{ padding:'0.75rem', borderTop:'1px solid #333333',
            display:'flex', gap:'0.5rem' }}>
            <input
              type='text'
              placeholder={`Mensaje ${destinatario === 'todos' ? 'global' : 'privado'}...`}
              value={texto}
              onChange={e => setTexto(e.target.value)}
              onKeyDown={handleKeyDown}
              style={{
                flex:1, padding:'0.5rem 0.75rem', borderRadius:'8px',
                border:'1px solid #333333', background:'#2a2a2a',
                color:'#e0e0e0', fontSize:'0.9rem', outline:'none',
              }}
            />
            <button onClick={handleEnviar} disabled={!texto.trim()}
              style={{
                padding:'0.5rem 0.75rem', borderRadius:'8px', border:'none',
                background: texto.trim() ? '#3a3a3a' : '#222222',
                color:      texto.trim() ? '#ffffff'  : '#555555',
                cursor:     texto.trim() ? 'pointer'  : 'not-allowed',
                fontWeight:700, fontSize:'1rem',
              }}>➤</button>
          </div>
        </div>
      )}

      {/* ── Botón flotante ── */}
      <button onClick={() => setAbierto(!abierto)} style={{
        width:'56px', height:'56px', borderRadius:'50%', border:'none',
        background:'#3a3a3a', color:'#ffffff', fontSize:'1.4rem',
        cursor:'pointer', boxShadow:'0 4px 12px rgba(0,0,0,0.4)',
        display:'flex', alignItems:'center', justifyContent:'center',
        marginLeft:'auto',
      }}>
        {abierto ? '✖' : '💬'}
      </button>
    </div>
  )
}