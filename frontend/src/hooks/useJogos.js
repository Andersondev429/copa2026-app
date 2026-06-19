import { useState, useEffect } from 'react'

export function useJogos(filtros = {}) {
  const [jogos, setJogos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fase      = filtros.fase       || ''
  const grupo     = filtros.grupo      || ''
  const status    = filtros.status     || ''
  const selecaoId = filtros.selecao_id || ''
  const data      = filtros.data       || ''
  const limit     = filtros.limit      || 200

  useEffect(() => {
    setLoading(true)
    setError(null)

    const params = new URLSearchParams()
    if (fase)      params.set('fase',       fase)
    if (grupo)     params.set('grupo',      grupo)
    if (status)    params.set('status',     status)
    if (selecaoId) params.set('selecao_id', selecaoId)
    if (data)      params.set('data',       data)
    params.set('limit', String(limit))

    fetch('/api/jogos?' + params.toString())
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json() })
      .then(d => { setJogos(d); setLoading(false) })
      .catch(e => { setError(e.message); setLoading(false) })
  }, [fase, grupo, status, selecaoId, data, limit])

  return { jogos, loading, error }
}

export function useJogo(id) {
  const [jogo, setJogo] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    fetch('/api/jogos/' + id)
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json() })
      .then(d => { setJogo(d); setLoading(false) })
      .catch(e => { setError(e.message); setLoading(false) })
  }, [id])

  return { jogo, loading, error }
}
