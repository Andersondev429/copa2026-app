import { useState, useEffect } from 'react'
import useAppStore from '../store/useAppStore'

export function useBolao() {
  const { sessionId, bolaoAtivo, setBolaoAtivo } = useAppStore()
  const [boloes, setBoloes] = useState([])
  const [loading, setLoading] = useState(true)

  const headers = { 'X-Session-Id': sessionId }

  useEffect(() => {
    fetch('/api/boloes', { headers })
      .then(r => r.json())
      .then(data => { setBoloes(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const criarBolao = async (nome) => {
    const res = await fetch('/api/boloes', {
      method: 'POST',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome }),
    })
    const data = await res.json()
    return data
  }

  return { boloes, bolaoAtivo, setBolaoAtivo, criarBolao, loading }
}
