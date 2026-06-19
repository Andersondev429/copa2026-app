import { useState, useEffect } from 'react'

export function useGrupos() {
  const [grupos, setGrupos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/api/grupos')
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json() })
      .then(data => { setGrupos(data); setLoading(false) })
      .catch(err => { setError(err.message); setLoading(false) })
  }, [])

  return { grupos, loading, error }
}

export function useGrupo(letra) {
  const [grupo, setGrupo] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!letra) return
    setLoading(true)
    setError(null)
    fetch('/api/grupos/' + letra)
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json() })
      .then(data => { setGrupo(data); setLoading(false) })
      .catch(err => { setError(err.message); setLoading(false) })
  }, [letra])

  return { grupo, loading, error }
}

// Extrai todas as seleções de todos os grupos (sem repetição)
export function useTodasSelecoes(grupos) {
  return grupos.flatMap(g => g.selecoes || [])
}
