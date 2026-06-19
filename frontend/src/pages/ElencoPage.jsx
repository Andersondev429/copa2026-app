import { useState, useEffect, useMemo } from 'react'
import FlagIcon from '../components/FlagIcon'

// ── Constantes de domínio ──────────────────────────────────────────────────────
const CONFEDERACOES = ['CONMEBOL', 'UEFA', 'CAF', 'CONCACAF', 'AFC', 'OFC']

const POS_LABEL = { GK: 'Goleiro', DEF: 'Defensor', MID: 'Meia', FWD: 'Atacante' }
const POS_COR   = { GK: 'text-yellow-400', DEF: 'text-blue-400', MID: 'text-green-400', FWD: 'text-red-400' }

const POS_BADGE_BG = {
  GK:  'bg-yellow-400/10 text-yellow-400 border-yellow-400/20',
  DEF: 'bg-blue-400/10 text-blue-400 border-blue-400/20',
  MID: 'bg-green-400/10 text-green-400 border-green-400/20',
  FWD: 'bg-red-400/10 text-red-400 border-red-400/20',
}

// ── Componentes auxiliares — Skeletons ─────────────────────────────────────────
function SkeletonGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="bg-copa-card border border-copa-border rounded-xl h-44 animate-pulse"
        />
      ))}
    </div>
  )
}

function SkeletonDetalhe() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header skeleton */}
      <div className="bg-copa-card border border-copa-border rounded-2xl p-6 flex gap-6 items-center">
        <div className="w-20 h-20 rounded-full bg-copa-border flex-shrink-0" />
        <div className="flex-1 space-y-3">
          <div className="h-7 w-52 bg-copa-border rounded" />
          <div className="h-4 w-36 bg-copa-border rounded" />
          <div className="flex gap-2">
            <div className="h-6 w-20 bg-copa-border rounded-full" />
            <div className="h-6 w-20 bg-copa-border rounded-full" />
          </div>
        </div>
      </div>
      {/* Tabela skeleton */}
      <div className="bg-copa-card border border-copa-border rounded-2xl p-4 space-y-3">
        {Array.from({ length: 11 }).map((_, i) => (
          <div key={i} className="h-10 bg-copa-border/50 rounded" />
        ))}
      </div>
    </div>
  )
}

// ── Card de seleção (grid view) ────────────────────────────────────────────────
function SelecaoCard({ selecao, onClick }) {
  return (
    <button
      onClick={() => onClick(selecao)}
      className="bg-copa-card border border-copa-border rounded-xl p-4 text-left
                 hover:border-copa-green hover:bg-[#1a1a1a] transition-all duration-200
                 focus:outline-none focus:ring-2 focus:ring-copa-green group w-full"
    >
      {/* Bandeira e grupo */}
      <div className="flex items-start justify-between mb-3">
        <FlagIcon codigoIso={selecao.codigo_iso} size={56} />
        <div className="text-right">
          <span className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">
            Grupo
          </span>
          <p className="font-display text-2xl text-copa-yellow leading-none">
            {selecao.grupo}
          </p>
        </div>
      </div>

      {/* Nome */}
      <p className="text-white font-semibold text-sm leading-tight group-hover:text-copa-green transition-colors mb-2">
        {selecao.nome_pt}
      </p>

      {/* Badges */}
      <div className="flex flex-wrap gap-1.5">
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-800 text-gray-400 border border-copa-border">
          Pote {selecao.pote}
        </span>
        {selecao.eh_cabeca_chave === 1 && (
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-copa-gold/15 text-copa-gold border border-copa-gold/25 font-semibold">
            Cabeça de chave
          </span>
        )}
        {selecao.eh_sede === 1 && (
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-copa-green/15 text-copa-green border border-copa-green/25 font-semibold">
            Sede
          </span>
        )}
      </div>
    </button>
  )
}

// ── Linha de jogador na tabela ─────────────────────────────────────────────────
function JogadorRow({ jogador, index }) {
  return (
    <tr className={`
      border-b border-copa-border/50 last:border-0
      ${index % 2 === 0 ? '' : 'bg-white/[0.02]'}
      hover:bg-copa-green/5 transition-colors
    `}>
      {/* Número */}
      <td className="py-3 pl-4 pr-3 text-center">
        <span className="font-mono text-sm text-gray-500 min-w-[24px] inline-block">
          {jogador.numero ?? '—'}
        </span>
      </td>

      {/* Nome */}
      <td className="py-3 pr-3">
        <div className="flex items-center gap-2">
          <span className="text-white text-sm font-medium">
            {jogador.nome_curto || jogador.nome}
          </span>
          {jogador.eh_capitao === 1 && (
            <span
              title="Capitão"
              className="text-[10px] px-1.5 py-0.5 rounded bg-copa-gold/20 text-copa-gold
                         border border-copa-gold/30 font-bold leading-none"
            >
              C
            </span>
          )}
        </div>
        {/* Nome completo abaixo se tiver apelido */}
        {jogador.nome_curto && jogador.nome_curto !== jogador.nome && (
          <p className="text-xs text-gray-600 mt-0.5">{jogador.nome}</p>
        )}
      </td>

      {/* Posição */}
      <td className="py-3 pr-3 hidden sm:table-cell">
        <span className={`
          text-xs px-2 py-1 rounded border font-semibold
          ${POS_BADGE_BG[jogador.posicao] || 'text-gray-400'}
        `}>
          {POS_LABEL[jogador.posicao] || jogador.posicao}
        </span>
      </td>

      {/* Clube */}
      <td className="py-3 pr-3 hidden md:table-cell">
        <span className="text-sm text-gray-400 truncate max-w-[160px] block">
          {jogador.clube || '—'}
        </span>
      </td>

      {/* Idade */}
      <td className="py-3 pr-4 text-center hidden sm:table-cell">
        <span className="font-mono text-sm text-gray-500">
          {jogador.idade ?? '—'}
        </span>
      </td>
    </tr>
  )
}

// ── Detalhe de seleção ─────────────────────────────────────────────────────────
function SelecaoDetalhe({ selecao, selecoes, onVoltar, onNavegar }) {
  const [jogadores, setJogadores]       = useState([])
  const [loadingJog, setLoadingJog]     = useState(true)
  const [errorJog, setErrorJog]         = useState(null)
  const [abaPos, setAbaPos]             = useState('TODOS')

  // Busca jogadores ao mudar seleção
  useEffect(() => {
    if (!selecao?.id) return
    setLoadingJog(true)
    setErrorJog(null)
    setAbaPos('TODOS')

    fetch(`/api/selecoes/${selecao.id}/jogadores`)
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json() })
      .then(d => { setJogadores(d); setLoadingJog(false) })
      .catch(e => { setErrorJog(e.message); setLoadingJog(false) })
  }, [selecao?.id])

  // Índice atual dentro da lista completa (para navegação prev/next)
  const indexAtual = useMemo(
    () => selecoes.findIndex(s => s.id === selecao.id),
    [selecoes, selecao.id]
  )

  const totalSelecoes = selecoes.length

  function navegar(direcao) {
    const novoIndex = (indexAtual + direcao + totalSelecoes) % totalSelecoes
    onNavegar(selecoes[novoIndex])
  }

  // Filtragem por posição
  const jogadoresFiltrados = useMemo(() => {
    if (abaPos === 'TODOS') return jogadores
    return jogadores.filter(j => j.posicao === abaPos)
  }, [jogadores, abaPos])

  // Contagem por posição
  const contagem = useMemo(() => {
    const c = { GK: 0, DEF: 0, MID: 0, FWD: 0 }
    jogadores.forEach(j => { if (c[j.posicao] !== undefined) c[j.posicao]++ })
    return c
  }, [jogadores])

  return (
    <div>
      {/* Barra de navegação */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onVoltar}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors
                     bg-copa-card border border-copa-border rounded-lg px-4 py-2 hover:border-gray-500"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Voltar
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navegar(-1)}
            title="Seleção anterior"
            className="w-9 h-9 rounded-lg bg-copa-card border border-copa-border text-gray-400
                       hover:text-white hover:border-gray-500 transition-colors flex items-center justify-center"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <span className="text-xs text-gray-600 font-mono min-w-[56px] text-center">
            {indexAtual + 1} / {totalSelecoes}
          </span>

          <button
            onClick={() => navegar(1)}
            title="Próxima seleção"
            className="w-9 h-9 rounded-lg bg-copa-card border border-copa-border text-gray-400
                       hover:text-white hover:border-gray-500 transition-colors flex items-center justify-center"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Header da seleção */}
      <div className="bg-copa-card border border-copa-border rounded-2xl p-6 mb-6">
        <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
          {/* Bandeira grande */}
          <div className="leading-none flex-shrink-0 select-none">
            <FlagIcon codigoIso={selecao.codigo_iso} size={88} className="rounded" />
          </div>

          {/* Informações principais */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h2 className="font-display text-4xl text-white tracking-widest leading-none">
                {selecao.nome_pt.toUpperCase()}
              </h2>
              {selecao.eh_cabeca_chave === 1 && (
                <span className="text-xs px-2 py-1 rounded-full bg-copa-gold/15 text-copa-gold
                                 border border-copa-gold/25 font-bold">
                  Cabeça de chave
                </span>
              )}
              {selecao.eh_sede === 1 && (
                <span className="text-xs px-2 py-1 rounded-full bg-copa-green/15 text-copa-green
                                 border border-copa-green/25 font-bold">
                  País sede
                </span>
              )}
            </div>

            <p className="text-sm text-gray-500 mb-3">
              {selecao.confederacao}
            </p>

            {/* Metadados em linha */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <div>
                <span className="text-gray-600 text-xs uppercase tracking-widest">Grupo</span>
                <p className="font-display text-xl text-copa-yellow leading-tight">
                  {selecao.grupo}
                </p>
              </div>
              <div>
                <span className="text-gray-600 text-xs uppercase tracking-widest">Pote</span>
                <p className="font-display text-xl text-gray-300 leading-tight">
                  {selecao.pote}
                </p>
              </div>
              {selecao.ranking_fifa && (
                <div>
                  <span className="text-gray-600 text-xs uppercase tracking-widest">Ranking FIFA</span>
                  <p className="font-display text-xl text-gray-300 leading-tight">
                    #{selecao.ranking_fifa}
                  </p>
                </div>
              )}
              {selecao.treinador && (
                <div>
                  <span className="text-gray-600 text-xs uppercase tracking-widest">Treinador</span>
                  <p className="text-sm text-gray-300 font-medium leading-tight mt-0.5">
                    {selecao.treinador}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Conteúdo — elenco */}
      {loadingJog && <SkeletonDetalhe />}

      {errorJog && (
        <div className="bg-red-900/30 border border-red-800 rounded-xl p-4">
          <p className="text-red-400 text-sm">Erro ao carregar elenco: {errorJog}</p>
        </div>
      )}

      {!loadingJog && !errorJog && (
        <div className="bg-copa-card border border-copa-border rounded-2xl overflow-hidden">
          {/* Abas de posição */}
          <div className="border-b border-copa-border px-4 pt-4 flex gap-1 overflow-x-auto"
               style={{ scrollbarWidth: 'none' }}>
            {/* Aba Todos */}
            <button
              onClick={() => setAbaPos('TODOS')}
              className={`px-4 py-2 text-sm font-semibold rounded-t-lg transition-colors whitespace-nowrap
                ${abaPos === 'TODOS'
                  ? 'bg-copa-dark text-white border-t border-x border-copa-border -mb-px'
                  : 'text-gray-500 hover:text-gray-300'
                }`}
            >
              Todos
              <span className="ml-1.5 text-xs font-mono text-gray-500">
                ({jogadores.length})
              </span>
            </button>

            {/* Abas GK / DEF / MID / FWD */}
            {Object.entries(POS_LABEL).map(([pos, label]) => (
              <button
                key={pos}
                onClick={() => setAbaPos(pos)}
                className={`px-4 py-2 text-sm font-semibold rounded-t-lg transition-colors whitespace-nowrap
                  ${abaPos === pos
                    ? 'bg-copa-dark text-white border-t border-x border-copa-border -mb-px'
                    : 'text-gray-500 hover:text-gray-300'
                  }`}
              >
                <span className={abaPos === pos ? POS_COR[pos] : ''}>
                  {label}
                </span>
                <span className="ml-1.5 text-xs font-mono text-gray-500">
                  ({contagem[pos]})
                </span>
              </button>
            ))}
          </div>

          {/* Tabela */}
          {jogadoresFiltrados.length === 0 ? (
            <div className="py-12 text-center text-gray-500 text-sm">
              Nenhum jogador encontrado para esta posição.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[400px]">
                <thead>
                  <tr className="border-b border-copa-border">
                    <th className="py-3 pl-4 pr-3 text-center text-[10px] text-gray-600 uppercase tracking-widest font-semibold w-10">
                      #
                    </th>
                    <th className="py-3 pr-3 text-left text-[10px] text-gray-600 uppercase tracking-widest font-semibold">
                      Nome
                    </th>
                    <th className="py-3 pr-3 text-left text-[10px] text-gray-600 uppercase tracking-widest font-semibold hidden sm:table-cell">
                      Posição
                    </th>
                    <th className="py-3 pr-3 text-left text-[10px] text-gray-600 uppercase tracking-widest font-semibold hidden md:table-cell">
                      Clube
                    </th>
                    <th className="py-3 pr-4 text-center text-[10px] text-gray-600 uppercase tracking-widest font-semibold hidden sm:table-cell w-14">
                      Idade
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {jogadoresFiltrados.map((jogador, i) => (
                    <JogadorRow key={jogador.id} jogador={jogador} index={i} />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ── Página principal ────────────────────────────────────────────────────────────
export default function ElencoPage() {
  const [selecoes, setSelecoes]           = useState([])
  const [loading, setLoading]             = useState(true)
  const [error, setError]                 = useState(null)
  const [busca, setBusca]                 = useState('')
  const [confFiltro, setConfFiltro]       = useState('TODOS')
  const [selecaoAtiva, setSelecaoAtiva]   = useState(null)

  // Carrega todas as seleções uma única vez
  useEffect(() => {
    setLoading(true)
    fetch('/api/selecoes')
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json() })
      .then(d => { setSelecoes(d); setLoading(false) })
      .catch(e => { setError(e.message); setLoading(false) })
  }, [])

  // Seleções filtradas para o grid (busca + confederação)
  const selecoesFiltradas = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    return selecoes.filter(s => {
      const passaBusca = !termo || s.nome_pt.toLowerCase().includes(termo)
      const passaConf  = confFiltro === 'TODOS' || s.confederacao === confFiltro
      return passaBusca && passaConf
    })
  }, [selecoes, busca, confFiltro])

  // Ao clicar num card do grid
  function abrirDetalhe(selecao) {
    setSelecaoAtiva(selecao)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Voltar para o grid
  function voltarGrid() {
    setSelecaoAtiva(null)
    setBusca('')
  }

  // Navegar prev/next (cicla sobre a lista COMPLETA, não a filtrada)
  function navegarSelecao(novaSelecao) {
    setSelecaoAtiva(novaSelecao)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      {/* Cabeçalho */}
      <div className="mb-6">
        <h1 className="font-display text-5xl text-copa-yellow tracking-widest">
          ELENCOS
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          {selecaoAtiva
            ? `Seleção ${selecaoAtiva.nome_pt} — elenco completo`
            : `Copa do Mundo FIFA 2026 — 48 seleções, 6 confederações`
          }
        </p>
      </div>

      {/* Erro de carregamento inicial */}
      {error && (
        <div className="bg-red-900/30 border border-red-800 rounded-xl p-4 mb-6">
          <p className="text-red-400 text-sm">Erro ao carregar seleções: {error}</p>
        </div>
      )}

      {/* ── GRID VIEW ────────────────────────────────────────────────────────── */}
      {!selecaoAtiva && (
        <>
          {/* Barra de busca + filtros */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            {/* Input de busca */}
            <div className="relative flex-1">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
              </svg>
              <input
                type="text"
                value={busca}
                onChange={e => setBusca(e.target.value)}
                placeholder="Buscar seleção..."
                className="w-full bg-copa-card border border-copa-border rounded-lg
                           pl-9 pr-4 py-2 text-sm text-white placeholder-gray-600
                           focus:outline-none focus:border-copa-green transition-colors"
              />
              {busca && (
                <button
                  onClick={() => setBusca('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* Filtros de confederação */}
          <div className="overflow-x-auto -mx-4 px-4 mb-6" style={{ scrollbarWidth: 'none' }}>
            <div className="flex gap-1.5" style={{ minWidth: 'max-content' }}>
              <button
                onClick={() => setConfFiltro('TODOS')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  confFiltro === 'TODOS'
                    ? 'bg-copa-green text-white'
                    : 'bg-copa-card border border-copa-border text-gray-400 hover:text-white hover:border-gray-500'
                }`}
              >
                Todos
                <span className="ml-1.5 text-xs font-mono opacity-70">({selecoes.length})</span>
              </button>

              {CONFEDERACOES.map(conf => {
                const qtd = selecoes.filter(s => s.confederacao === conf).length
                return (
                  <button
                    key={conf}
                    onClick={() => setConfFiltro(conf)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                      confFiltro === conf
                        ? 'bg-copa-green text-white'
                        : 'bg-copa-card border border-copa-border text-gray-400 hover:text-white hover:border-gray-500'
                    }`}
                  >
                    {conf}
                    <span className="ml-1.5 text-xs font-mono opacity-70">({qtd})</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Loading skeleton */}
          {loading && <SkeletonGrid />}

          {/* Estado vazio após filtro */}
          {!loading && selecoesFiltradas.length === 0 && !error && (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">🔍</p>
              <p className="text-gray-400 font-semibold">Nenhuma seleção encontrada</p>
              <p className="text-gray-600 text-sm mt-1">Tente outro nome ou mude o filtro.</p>
              <button
                onClick={() => { setBusca(''); setConfFiltro('TODOS') }}
                className="mt-4 text-copa-green text-sm hover:underline"
              >
                Limpar filtros
              </button>
            </div>
          )}

          {/* Contador de resultados */}
          {!loading && selecoesFiltradas.length > 0 && (
            <p className="text-xs text-gray-600 mb-4">
              {selecoesFiltradas.length} seleç{selecoesFiltradas.length === 1 ? 'ão' : 'ões'} encontrada{selecoesFiltradas.length !== 1 ? 's' : ''}
            </p>
          )}

          {/* Grid de cards */}
          {!loading && selecoesFiltradas.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {selecoesFiltradas.map(selecao => (
                <SelecaoCard
                  key={selecao.id}
                  selecao={selecao}
                  onClick={abrirDetalhe}
                />
              ))}
            </div>
          )}
        </>
      )}

      {/* ── DETAIL VIEW ──────────────────────────────────────────────────────── */}
      {selecaoAtiva && (
        <SelecaoDetalhe
          selecao={selecaoAtiva}
          selecoes={selecoes}
          onVoltar={voltarGrid}
          onNavegar={navegarSelecao}
        />
      )}
    </div>
  )
}
