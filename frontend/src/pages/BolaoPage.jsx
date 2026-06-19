import { useState, useEffect, useMemo, useCallback, useRef } from 'react'
import useAppStore from '../store/useAppStore'
import SimuladorGrupos from '../components/bolao/SimuladorGrupos'
import Chaveamento from '../components/bolao/Chaveamento'
import { calcularClassificacaoPorGrupo, montarOitavas } from '../utils/chaveamento'

// ─── Utilitário de vencedor KO ────────────────────────────────────────────────

function getVencedor(selecaoA, selecaoB, palpite) {
  if (!palpite || palpite.gols_a === null || palpite.gols_b === null) return null
  const { gols_a, gols_b, pen_a, pen_b, prorrogacao } = palpite
  if (gols_a > gols_b) return selecaoA
  if (gols_b > gols_a) return selecaoB
  if (!prorrogacao) return null
  if ((pen_a ?? 0) > (pen_b ?? 0)) return selecaoA
  if ((pen_b ?? 0) > (pen_a ?? 0)) return selecaoB
  return null
}

// ─── Estado inicial dos palpites KO ──────────────────────────────────────────

function palpiteVazio() {
  return { gols_a: null, gols_b: null, pen_a: null, pen_b: null, prorrogacao: false }
}

function criarPalpitesKOIniciais() {
  return {
    oitavas:  Array(16).fill(null).map(palpiteVazio),
    quartas:  Array(8).fill(null).map(palpiteVazio),
    semi:     Array(4).fill(null).map(palpiteVazio),
    final:    palpiteVazio(),
    terceiro: palpiteVazio(),
  }
}

// ─── Modal criar bolão ────────────────────────────────────────────────────────

function ModalCriarBolao({ onConfirmar, onCancelar }) {
  const [nome, setNome] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!nome.trim()) return
    onConfirmar(nome.trim())
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
      <div className="bg-copa-card border border-copa-border rounded-2xl p-6 w-full max-w-sm shadow-2xl">
        <h3 className="font-display text-2xl text-copa-yellow mb-4 tracking-wide">
          Criar Bolão
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={nome}
            onChange={e => setNome(e.target.value)}
            placeholder="Nome do bolão..."
            maxLength={60}
            autoFocus
            className="w-full bg-[#1f1f1f] border border-copa-border rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-copa-yellow transition-colors"
          />
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onCancelar}
              className="flex-1 py-2.5 rounded-xl border border-copa-border text-gray-400 hover:text-white hover:border-gray-500 transition-colors text-sm font-medium"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={!nome.trim()}
              className="flex-1 py-2.5 rounded-xl bg-copa-green text-white font-bold hover:bg-green-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed text-sm"
            >
              Criar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ─── Barra de status de salvar ────────────────────────────────────────────────

function StatusSalvar({ status }) {
  if (status === 'idle') return null
  const config = {
    saving: { text: 'Salvando...', cls: 'text-gray-400', icon: '⏳' },
    saved:  { text: 'Salvo',      cls: 'text-copa-green', icon: '✓' },
    error:  { text: 'Erro ao salvar', cls: 'text-red-400', icon: '✗' },
  }
  const { text, cls, icon } = config[status] || config.saving
  return (
    <span className={`text-xs font-medium flex items-center gap-1 transition-all ${cls}`}>
      <span>{icon}</span>
      <span>{text}</span>
    </span>
  )
}

// ─── Componente principal ─────────────────────────────────────────────────────

const ABAS = [
  { id: 'grupos',  label: 'Grupos' },
  { id: 'oitavas', label: 'Oitavas' },
  { id: 'quartas', label: 'Quartas' },
  { id: 'semi',    label: 'Semis' },
  { id: 'final',   label: 'Final' },
]

export default function BolaoPage() {
  const { sessionId } = useAppStore()

  // ── Estados ─────────────────────────────────────────────────────────────────
  const [boloes, setBoloes]           = useState([])
  const [bolaoAtivo, setBolaoAtivo]   = useState(null)
  const [modalCriar, setModalCriar]   = useState(false)
  const [abaAtiva, setAbaAtiva]       = useState('grupos')

  const [palpitesGrupos, setPalpitesGrupos] = useState({})
  const [palpitesKO, setPalpitesKO]         = useState(criarPalpitesKOIniciais)

  const [jogosGrupo, setJogosGrupo]   = useState([])
  const [grupos, setGrupos]           = useState([])
  const [carregando, setCarregando]   = useState(true)
  const [salvandoStatus, setSalvandoStatus] = useState('idle')

  const debounceRef = useRef(null)

  const headers = useMemo(() => ({ 'X-Session-Id': sessionId }), [sessionId])

  // ── Carregamento inicial ──────────────────────────────────────────────────

  useEffect(() => {
    async function carregar() {
      setCarregando(true)
      try {
        const [boloesRes, jogosRes, gruposRes] = await Promise.all([
          fetch('/api/boloes',            { headers }),
          fetch('/api/jogos?fase=grupo',  { headers }),
          fetch('/api/grupos',            { headers }),
        ])

        const boloesData  = await boloesRes.json()
        const jogosData   = await jogosRes.json()
        const gruposData  = await gruposRes.json()

        const listaJogos  = Array.isArray(jogosData)  ? jogosData  : (jogosData.jogos   ?? [])
        const listaGrupos = Array.isArray(gruposData) ? gruposData : (gruposData.grupos  ?? [])
        const listaBoloes = Array.isArray(boloesData) ? boloesData : (boloesData.boloes  ?? [])

        setJogosGrupo(listaJogos)
        setGrupos(listaGrupos)
        setBoloes(listaBoloes)

        if (listaBoloes.length > 0) {
          setBolaoAtivo(listaBoloes[0])
        } else {
          // Cria bolão automaticamente
          try {
            const res = await fetch('/api/boloes', {
              method: 'POST',
              headers: { ...headers, 'Content-Type': 'application/json' },
              body: JSON.stringify({ nome: 'Meu Bolão' }),
            })
            if (res.ok) {
              const novo = await res.json()
              setBoloes([novo])
              setBolaoAtivo(novo)
            }
          } catch {
            // bolão não criado — sem bloqueio
          }
        }
      } catch (err) {
        console.error('Erro ao carregar bolão:', err)
      } finally {
        setCarregando(false)
      }
    }
    carregar()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // ── Carrega palpites quando bolão ativo muda ──────────────────────────────

  useEffect(() => {
    if (!bolaoAtivo?.id) return
    fetch(`/api/boloes/${bolaoAtivo.id}/palpites`, { headers })
      .then(r => r.json())
      .then(data => {
        const lista = Array.isArray(data) ? data : (data.palpites ?? [])
        const map = {}
        for (const p of lista) {
          map[p.jogo_id] = { gols_a: p.gols_a, gols_b: p.gols_b }
        }
        setPalpitesGrupos(map)
      })
      .catch(() => {})
  }, [bolaoAtivo?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  // ── Handlers ──────────────────────────────────────────────────────────────

  const handlePalpiteChange = useCallback((jogoId, gols_a, gols_b) => {
    setPalpitesGrupos(prev => ({ ...prev, [jogoId]: { gols_a, gols_b } }))

    clearTimeout(debounceRef.current)
    setSalvandoStatus('saving')
    debounceRef.current = setTimeout(async () => {
      if (!bolaoAtivo?.id) return
      try {
        await fetch(`/api/boloes/${bolaoAtivo.id}/palpites`, {
          method: 'POST',
          headers: { ...headers, 'Content-Type': 'application/json' },
          body: JSON.stringify({ jogo_id: jogoId, gols_a, gols_b }),
        })
        setSalvandoStatus('saved')
        setTimeout(() => setSalvandoStatus('idle'), 2000)
      } catch {
        setSalvandoStatus('error')
      }
    }, 800)
  }, [bolaoAtivo, headers])

  const handlePalpiteKO = useCallback((rodada, idx, campo, valor) => {
    setPalpitesKO(prev => {
      if (rodada === 'final' || rodada === 'terceiro') {
        return { ...prev, [rodada]: { ...prev[rodada], [campo]: valor } }
      }
      const arr = [...prev[rodada]]
      arr[idx] = { ...arr[idx], [campo]: valor }
      return { ...prev, [rodada]: arr }
    })
  }, [])

  async function criarBolao(nome) {
    try {
      const res = await fetch('/api/boloes', {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome }),
      })
      if (!res.ok) return
      const novo = await res.json()
      setBoloes(prev => [...prev, novo])
      setBolaoAtivo(novo)
      setPalpitesGrupos({})
      setPalpitesKO(criarPalpitesKOIniciais())
      setModalCriar(false)
    } catch {
      // silencioso
    }
  }

  async function deletarBolao() {
    if (!bolaoAtivo?.id) return
    const ok = window.confirm(`Excluir o bolão "${bolaoAtivo.nome}"? Esta ação não pode ser desfeita.`)
    if (!ok) return
    try {
      await fetch(`/api/boloes/${bolaoAtivo.id}`, { method: 'DELETE', headers })
      const restantes = boloes.filter(b => b.id !== bolaoAtivo.id)
      setBoloes(restantes)
      setBolaoAtivo(restantes[0] ?? null)
      setPalpitesGrupos({})
      setPalpitesKO(criarPalpitesKOIniciais())
    } catch {
      // silencioso
    }
  }

  function mudarBolao(id) {
    const b = boloes.find(b => b.id === Number(id))
    if (b) {
      setBolaoAtivo(b)
      setPalpitesGrupos({})
      setPalpitesKO(criarPalpitesKOIniciais())
    }
  }

  // ── Cálculo da classificação e chaveamento (tempo real) ───────────────────

  const classificacaoPorGrupo = useMemo(() =>
    calcularClassificacaoPorGrupo(grupos, jogosGrupo, palpitesGrupos),
    [grupos, jogosGrupo, palpitesGrupos]
  )

  const oitavas = useMemo(() =>
    montarOitavas(classificacaoPorGrupo),
    [classificacaoPorGrupo]
  )

  // Monta quartas a partir dos vencedores das oitavas
  const quartasMatchups = useMemo(() => {
    const v = (idx) => getVencedor(
      oitavas[idx]?.selecaoA,
      oitavas[idx]?.selecaoB,
      palpitesKO.oitavas[idx]
    )
    return [
      { selecaoA: v(0),  selecaoB: v(1)  },
      { selecaoA: v(2),  selecaoB: v(3)  },
      { selecaoA: v(4),  selecaoB: v(5)  },
      { selecaoA: v(6),  selecaoB: v(7)  },
      { selecaoA: v(8),  selecaoB: v(9)  },
      { selecaoA: v(10), selecaoB: v(11) },
      { selecaoA: v(12), selecaoB: v(13) },
      { selecaoA: v(14), selecaoB: v(15) },
    ]
  }, [oitavas, palpitesKO.oitavas])

  // Monta semis a partir dos vencedores das quartas
  const semisMatchups = useMemo(() => {
    const v = (idx) => getVencedor(
      quartasMatchups[idx]?.selecaoA,
      quartasMatchups[idx]?.selecaoB,
      palpitesKO.quartas[idx]
    )
    return [
      { selecaoA: v(0), selecaoB: v(1) },
      { selecaoA: v(2), selecaoB: v(3) },
      { selecaoA: v(4), selecaoB: v(5) },
      { selecaoA: v(6), selecaoB: v(7) },
    ]
  }, [quartasMatchups, palpitesKO.quartas])

  // Monta final a partir dos vencedores das semis
  const finalMatchup = useMemo(() => {
    const v = (idx) => getVencedor(
      semisMatchups[idx]?.selecaoA,
      semisMatchups[idx]?.selecaoB,
      palpitesKO.semi[idx]
    )
    return { selecaoA: v(0), selecaoB: v(2) }
  }, [semisMatchups, palpitesKO.semi])

  // Monta 3o lugar (perdedores das semis S0 e S2)
  const terceiroMatchup = useMemo(() => {
    function getPerdedor(selecaoA, selecaoB, palpite) {
      const venc = getVencedor(selecaoA, selecaoB, palpite)
      if (!venc) return null
      return venc.id === selecaoA?.id ? selecaoB : selecaoA
    }
    return {
      selecaoA: getPerdedor(
        semisMatchups[0]?.selecaoA, semisMatchups[0]?.selecaoB, palpitesKO.semi[0]
      ),
      selecaoB: getPerdedor(
        semisMatchups[2]?.selecaoA, semisMatchups[2]?.selecaoB, palpitesKO.semi[2]
      ),
    }
  }, [semisMatchups, palpitesKO.semi])

  // ── Progresso ─────────────────────────────────────────────────────────────

  const totalPalpites = Object.keys(palpitesGrupos).length
  const progresso     = Math.round((totalPalpites / 48) * 100)

  // ── Renderização ──────────────────────────────────────────────────────────

  if (carregando) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <div className="text-gray-500 text-sm animate-pulse">Carregando bolão...</div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
        <div className="flex-1">
          <h1 className="font-display text-4xl sm:text-5xl text-copa-yellow tracking-wide leading-none">
            BOLÃO 2026
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Simule os placares e monte o seu chaveamento
          </p>
        </div>

        {/* Seletor de bolão + ações */}
        <div className="flex items-center gap-2 flex-wrap">
          {boloes.length > 0 && (
            <select
              value={bolaoAtivo?.id ?? ''}
              onChange={e => mudarBolao(e.target.value)}
              className="bg-[#1f1f1f] border border-copa-border rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-copa-yellow cursor-pointer"
            >
              {boloes.map(b => (
                <option key={b.id} value={b.id}>{b.nome}</option>
              ))}
            </select>
          )}

          {/* Criar novo bolão */}
          <button
            type="button"
            onClick={() => setModalCriar(true)}
            title="Criar novo bolão"
            className="w-9 h-9 rounded-xl bg-copa-green text-white font-bold text-xl flex items-center justify-center hover:bg-green-700 transition-colors flex-shrink-0"
          >
            +
          </button>

          {/* Deletar bolão ativo */}
          {bolaoAtivo && (
            <button
              type="button"
              onClick={deletarBolao}
              title="Excluir bolão"
              className="w-9 h-9 rounded-xl border border-red-900/60 text-red-500 hover:bg-red-900/30 transition-colors flex items-center justify-center flex-shrink-0"
            >
              🗑
            </button>
          )}

          <StatusSalvar status={salvandoStatus} />
        </div>
      </div>

      {/* ── Barra de progresso ─────────────────────────────────────────────── */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-500">
            <span className="text-copa-yellow font-bold">{totalPalpites}</span>
            <span className="text-gray-600">/48 palpites preenchidos</span>
          </span>
          <span className="text-gray-600">{progresso}%</span>
        </div>
        <div className="h-2 bg-copa-border rounded-full overflow-hidden">
          <div
            className="h-2 bg-copa-green rounded-full transition-all duration-500"
            style={{ width: `${progresso}%` }}
          />
        </div>
      </div>

      {/* ── Tabs ────────────────────────────────────────────────────────────── */}
      <div className="flex gap-1 overflow-x-auto pb-1">
        {ABAS.map(aba => (
          <button
            key={aba.id}
            onClick={() => setAbaAtiva(aba.id)}
            className={`
              px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all flex-shrink-0
              ${abaAtiva === aba.id
                ? 'bg-copa-yellow text-copa-dark shadow-lg shadow-copa-yellow/20'
                : 'bg-[#1a1a1a] text-gray-400 border border-copa-border hover:border-copa-yellow/40 hover:text-gray-200'
              }
            `}
          >
            {aba.label}
          </button>
        ))}
      </div>

      {/* ── Aviso palpites incompletos (em abas de KO) ─────────────────────── */}
      {abaAtiva !== 'grupos' && totalPalpites < 48 && (
        <div className="bg-[#1a1200] border border-copa-yellow/20 rounded-xl px-4 py-3 text-xs text-copa-yellow/80 flex items-start gap-2">
          <span className="text-base flex-shrink-0">⚠</span>
          <span>
            Preencha todos os 48 palpites da fase de grupos para ver o chaveamento completo.
            <span className="text-gray-600 ml-1">({48 - totalPalpites} palpites faltando)</span>
          </span>
        </div>
      )}

      {/* ── Conteúdo da aba ─────────────────────────────────────────────────── */}
      {abaAtiva === 'grupos' ? (
        <SimuladorGrupos
          grupos={grupos}
          jogosGrupo={jogosGrupo}
          palpites={palpitesGrupos}
          onPalpiteChange={handlePalpiteChange}
          totalPalpites={totalPalpites}
        />
      ) : (
        <Chaveamento
          oitavas={oitavas}
          quartas={quartasMatchups}
          semis={semisMatchups}
          final={finalMatchup}
          terceiro={terceiroMatchup}
          palpitesKO={palpitesKO}
          onPalpiteKO={handlePalpiteKO}
          rodadaDestaque={abaAtiva}
        />
      )}

      {/* ── Modal criar bolão ───────────────────────────────────────────────── */}
      {modalCriar && (
        <ModalCriarBolao
          onConfirmar={criarBolao}
          onCancelar={() => setModalCriar(false)}
        />
      )}
    </div>
  )
}
