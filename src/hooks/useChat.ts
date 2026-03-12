import { useState, useEffect, useRef } from 'react'
import { supabase } from '../lib/supabaseClient'

interface Mensaje { id: string; texto: string; usuario: string; hora: string }

export function useChat(sala: string) {
  const [mensajes, setMensajes] = useState<Mensaje[]>([])
  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null)

  useEffect(() => {
    setMensajes([])

    const channel = supabase
      .channel(sala)
      .on('broadcast', { event: 'mensaje' }, ({ payload }) => {
        const nuevo = payload as Mensaje
        // evitar duplicados por id
        setMensajes(prev => 
          prev.some(m => m.id === nuevo.id) ? prev : [...prev, nuevo]
        )
      })
      .subscribe()

    channelRef.current = channel

    return () => { 
      supabase.removeChannel(channel)
      channelRef.current = null
    }
  }, [sala])

  const enviarMensaje = async (texto: string, usuario: string) => {
    if (!channelRef.current) return
    
    const mensaje: Mensaje = {
      id: crypto.randomUUID(),
      texto,
      usuario,
      hora: new Date().toLocaleTimeString()
    }

    // agregar localmente primero
    setMensajes(prev => [...prev, mensaje])

    await channelRef.current.send({
      type: 'broadcast',
      event: 'mensaje',
      payload: mensaje
    })
  }

  return { mensajes, enviarMensaje }
}