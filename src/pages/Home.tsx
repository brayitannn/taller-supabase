import { useRealtimeTasks }  from '../hooks/useRealtimeTasks'
import { usePresence }       from '../hooks/usePresence'
import { useAuthContext }    from '../context/AuthContext'
import { TaskForm }          from '../components/TaskForm'
import { TaskItem }          from '../components/TaskItem'
import { RealtimeIndicator } from '../components/RealtimeIndicator'
import { ChatBox }           from '../components/ChatBox'
import { Link } from 'react-router-dom'

export function Home() {
  const { tareas, loading, conectado, crearTarea, actualizarTarea, eliminarTarea } =
    useRealtimeTasks()
  const { onlineUsers } = usePresence('sala-principal')
  const { signOut }     = useAuthContext()

  if (loading) return <div>Cargando tareas...</div>

  return (
    <div style={{ maxWidth:'800px', margin:'2rem auto', padding:'0 1rem' }}>

      {/* ── Nav ── */}
      <nav style={{ display:'flex', justifyContent:'space-between',
        alignItems:'center', marginBottom:'1.5rem',
        padding:'0.75rem 1rem', background:'#1e1e1e', borderRadius:'10px' }}>
        <div style={{ display:'flex', gap:'1rem' }}>
          <Link to='/'>📋 Mis Tareas</Link>
          <Link to='/dashboard'>📊 Dashboard</Link>
        </div>
        <div style={{ display:'flex', gap:'1rem', alignItems:'center' }}>
          <RealtimeIndicator conectado={conectado} />
          <span style={{ fontSize:'0.85rem', color:'#64748b' }}>
            👥 {onlineUsers.length} en línea
          </span>
          <button onClick={signOut}>Salir</button>
        </div>
      </nav>

      <h1>📋 Mis Tareas</h1>

      <TaskForm
        onCrear={async (titulo, descripcion) => {
          await crearTarea({ titulo, descripcion: descripcion || null })
        }}
      />

      {tareas.length === 0
        ? <p style={{ color:'#94a3b8' }}>No tienes tareas aún. ¡Crea una!</p>
        : tareas.map(t => (
            <TaskItem key={t.id} tarea={t}
              onActualizar={async (id, completada) => {
                await actualizarTarea(id, { completada })
              }}
              onEditar={async (id, titulo, descripcion) => {
                await actualizarTarea(id, { titulo, descripcion: descripcion || null })
              }}
              onEliminar={eliminarTarea}
            />
          ))
      }

      <p style={{ color:'#94a3b8', fontSize:'0.9rem' }}>
        {tareas.filter(t => t.completada).length} / {tareas.length} completadas
      </p>

      {/* ── Chat flotante ── */}
      <ChatBox />

    </div>
  )
}