import { useState, useEffect, useCallback } from 'react'
import CampoFutebol, { FORMACOES } from '../components/escalacao/CampoFutebol'
import ListaConvocados from '../components/escalacao/ListaConvocados'

const API_BASE = '/api'

const FORMACOES_DISPONIVEIS = Object.keys(FORMACOES)

const POS_LABEL = {
  GK:  { label: 'GOL', cor: 'bg-yellow-900 text-yellow-400' },
  DEF: { label: 'DEF', cor: 'bg-blue-900  text-blue-400'   },
  MID: { label: 'MEI', cor: 'bg-green-900 text-green-400'  },
  FWD: { label: 'ATA', cor: 'bg-red-900   text-red-400'    },
}

// Garante que o session id existe no sessionStorage
function getSessionId() {
  let id = sessionStorage.getItem('copa2026_session_id')
  if (!id) {
    id = crypto.randomUUID()
    sessionStorage.setItem('copa2026_session_id', id)
  }
  return id
}

export default function EscalacaoPage() {
  const [formacao, setFormacao]                   = useState('4-3-3')
  const [titulares, setTitulares]                 = useState({}) // { [slotIndex]: jogador }
  const [slotParaPreenchimento, setSlotPara]       = useState(null) // indice do slot clicado (modal)
  const [nomeEscalacao, setNomeEscalacao]           = useState('Minha Escalação')
  const [jogadores, setJogadores]                 = useState([])
  const [carregando, setCarregando]               = useState(true)
  const [salvando, setSalvando]                   = useState(false)
  const [salvo, setSalvo]                         = useState(false)
  const [erro, setErro]                           = useState(null)
  const [escalacoesSalvas, setEscalacoesSalvas]   = useState([])
  const [erroSalvar, setErroSalvar]               = useState(null)

  // IDs dos jogadores titulares
  const titularIds = new Set(
    Object.values(titulares).map((j) => j.id)
  )

  // Jogadores reservas (nao titulares)
  const reservas = jogadores.filter((j) => !titularIds.has(j.id))

  // -------------------------------------------------------------------------
  // Carrega elenco do Brasil
  // -------------------------------------------------------------------------
  useEffect(() => {
    setCarregando(true)
    fetch(`${API_BASE}/selecoes/25/jogadores`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      })
      .then((data) => {
        // API pode retornar array direto ou { jogadores: [...] }
        const lista = Array.isArray(data) ? data : (data.jogadores ?? [])
        setJogadores(lista)
      })
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false))
  }, [])

  // -------------------------------------------------------------------------
  // Carrega escalacoes salvas da sessao
  // -------------------------------------------------------------------------
  const carregarEscalacoes = useCallback(() => {
    const sessionId = getSessionId()
    fetch(`${API_BASE}/escalacoes`, {
      headers: { 'X-Session-Id': sessionId },
    })
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        const lista = Array.isArray(data) ? data : (data.escalacoes ?? [])
        setEscalacoesSalvas(lista.slice(0, 5))
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    carregarEscalacoes()
  }, [carregarEscalacoes])

  // -------------------------------------------------------------------------
  // Limpa titulares ao mudar formacao (slots mudam de significado)
  // -------------------------------------------------------------------------
  function handleFormacaoChange(novaFormacao) {
    if (novaFormacao === formacao) return
    if (Object.keys(titulares).length > 0) {
      if (!window.confirm('Trocar a formação vai limpar a escalação atual. Continuar?')) return
    }
    setFormacao(novaFormacao)
    setTitulares({})
  }

  // -------------------------------------------------------------------------
  // Drop no campo: coloca jogador no slot
  // -------------------------------------------------------------------------
  function handleDrop(slotIndex, jogadorId) {
    const jogador = jogadores.find((j) => j.id === jogadorId)
    if (!jogador) return

    setTitulares((prev) => {
      const novo = { ...prev }

      // Remove o jogador de qualquer slot anterior
      for (const [idx, j] of Object.entries(novo)) {
        if (j.id === jogadorId) {
          delete novo[idx]
        }
      }

      // Se havia outro jogador no slot destino, ele vai para o slot de origem
      // (troca de slots — apenas se o jogador arrastado veio de um slot)
      const jogadorNoDestino = prev[slotIndex]
      const slotOrigem = Object.keys(prev).find(
        (idx) => prev[idx]?.id === jogadorId
      )
      if (jogadorNoDestino && slotOrigem !== undefined) {
        novo[Number(slotOrigem)] = jogadorNoDestino
      }

      novo[slotIndex] = jogador
      return novo
    })
  }

  // -------------------------------------------------------------------------
  // Clique em slot: abre modal mobile
  // -------------------------------------------------------------------------
  function handleSlotClick(slotIndex) {
    // Se o slot tem jogador, remove ele (toggle)
    if (titulares[slotIndex]) {
      setTitulares((prev) => {
        const novo = { ...prev }
        delete novo[slotIndex]
        return novo
      })
      return
    }
    setSlotPara(slotIndex)
  }

  // -------------------------------------------------------------------------
  // Clique em jogador na lista lateral
  // -------------------------------------------------------------------------
  function handleJogadorClick(jogador) {
    // Se tem slot aguardando, preenche ele
    if (slotParaPreenchimento !== null) {
      handleDrop(slotParaPreenchimento, jogador.id)
      setSlotPara(null)
      return
    }

    // Se o jogador ja e titular, remove
    if (titularIds.has(jogador.id)) {
      setTitulares((prev) => {
        const novo = { ...prev }
        for (const [idx, j] of Object.entries(novo)) {
          if (j.id === jogador.id) delete novo[idx]
        }
        return novo
      })
      return
    }

    // Coloca no primeiro slot vazio
    const slots = FORMACOES[formacao] ?? FORMACOES['4-3-3']
    const primeiroVazio = slots.findIndex((_, i) => !titulares[i])
    if (primeiroVazio !== -1) {
      handleDrop(primeiroVazio, jogador.id)
    }
  }

  // -------------------------------------------------------------------------
  // Salvar escalacao
  // -------------------------------------------------------------------------
  async function handleSalvar() {
    setErroSalvar(null)

    const qtdTitulares = Object.keys(titulares).length

    if (qtdTitulares < 11) {
      setErroSalvar(`Escale 11 jogadores antes de salvar (${qtdTitulares}/11).`)
      return
    }

    // Verifica goleiro no slot 0
    if (!titulares[0]) {
      setErroSalvar('O slot de goleiro (posição 0) está vazio. Escale um goleiro.')
      return
    }

    setSalvando(true)
    try {
      const sessionId = getSessionId()
      const body = {
        nome: nomeEscalacao.trim() || 'Minha Escalação',
        formacao,
        titulares: Object.entries(titulares).map(([slot, j]) => ({
          slot: Number(slot),
          jogador_id: j.id,
        })),
        reservas: reservas.map((j) => j.id),
      }

      const resp = await fetch(`${API_BASE}/escalacoes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Session-Id': sessionId,
        },
        body: JSON.stringify(body),
      })

      if (!resp.ok) {
        const data = await resp.json().catch(() => ({}))
        throw new Error(data.error || `HTTP ${resp.status}`)
      }

      setSalvo(true)
      setTimeout(() => setSalvo(false), 3000)
      carregarEscalacoes()
    } catch (e) {
      setErroSalvar(e.message)
    } finally {
      setSalvando(false)
    }
  }

  // -------------------------------------------------------------------------
  // Excluir escalacao salva
  // -------------------------------------------------------------------------
  async function handleExcluir(id) {
    if (!window.confirm('Excluir esta escalação?')) return
    const sessionId = getSessionId()
    try {
      await fetch(`${API_BASE}/escalacoes/${id}`, {
        method: 'DELETE',
        headers: { 'X-Session-Id': sessionId },
      })
      carregarEscalacoes()
    } catch {}
  }

  // -------------------------------------------------------------------------
  // Carregar escalacao salva no campo
  // -------------------------------------------------------------------------
  function handleCarregarEscalacao(esc) {
    if (Object.keys(titulares).length > 0) {
      if (!window.confirm('Isso vai substituir a escalação atual. Continuar?')) return
    }
    setFormacao(esc.formacao ?? '4-3-3')
    setNomeEscalacao(esc.nome ?? 'Minha Escalação')

    // Reconstroi o mapa de titulares
    const titularesJson = typeof esc.titulares_json === 'string'
      ? JSON.parse(esc.titulares_json)
      : (esc.titulares ?? [])

    const novoMapa = {}
    for (const entry of titularesJson) {
      const jogador = jogadores.find((j) => j.id === entry.jogador_id)
      if (jogador) novoMapa[entry.slot] = jogador
    }
    setTitulares(novoMapa)
  }

  // =========================================================================
  // RENDER
  // =========================================================================

  if (carregando) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="inline-block w-8 h-8 border-2 border-copa-green border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-gray-400">Carregando elenco do Brasil...</p>
      </div>
    )
  }

  if (erro) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-red-400 text-lg">Erro ao carregar elenco: {erro}</p>
        <p className="text-gray-500 text-sm mt-2">Tente recarregar a página. Se o erro persistir, o servidor pode estar temporariamente indisponível.</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* ------------------------------------------------------------------ */}
      {/* Cabecalho */}
      {/* ------------------------------------------------------------------ */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-4xl text-copa-yellow leading-none">
            Escalação
          </h1>
          <p className="text-gray-400 text-sm mt-1">Seleção Brasileira — Monte seu time ideal</p>
        </div>

        {/* Seletor de formacao */}
        <div className="flex flex-wrap gap-1">
          {FORMACOES_DISPONIVEIS.map((f) => (
            <button
              key={f}
              onClick={() => handleFormacaoChange(f)}
              className={`px-3 py-1.5 rounded-lg text-sm font-bold transition-colors ${
                formacao === f
                  ? 'bg-copa-green text-white shadow-lg shadow-copa-green/20'
                  : 'bg-copa-card border border-copa-border text-gray-300 hover:border-copa-green hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Layout principal: campo + painel */}
      {/* ------------------------------------------------------------------ */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6 mb-6">
        {/* Campo */}
        <div className="w-full max-w-sm mx-auto lg:max-w-none">
          <CampoFutebol
            formacao={formacao}
            titulares={titulares}
            onSlotClick={handleSlotClick}
            onDrop={handleDrop}
          />
          <p className="text-center text-gray-500 text-xs mt-2">
            Arraste jogadores para o campo ou clique nos slots
          </p>
        </div>

        {/* Painel lateral */}
        <div className="h-[480px] lg:h-auto">
          <ListaConvocados
            jogadores={jogadores}
            titularIds={titularIds}
            onJogadorClick={handleJogadorClick}
          />
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Banco de reservas */}
      {/* ------------------------------------------------------------------ */}
      {reservas.length > 0 && (
        <div className="bg-copa-card border border-copa-border rounded-xl p-4 mb-6">
          <h3 className="text-gray-400 text-sm font-bold mb-3">
            Banco de Reservas ({reservas.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {reservas.map((jogador) => {
              const pos = POS_LABEL[jogador.posicao]
              return (
                <button
                  key={jogador.id}
                  onClick={() => handleJogadorClick(jogador)}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('jogadorId', String(jogador.id))
                    e.dataTransfer.effectAllowed = 'move'
                  }}
                  className="flex items-center gap-1.5 bg-copa-dark border border-copa-border hover:border-copa-green rounded-lg px-2 py-1.5 transition-colors group"
                  title={`${jogador.nome} — clique para escalar`}
                >
                  <span className="text-white font-mono text-xs w-4 text-center">
                    {jogador.numero ?? '-'}
                  </span>
                  <span className="text-white text-xs font-semibold group-hover:text-copa-green transition-colors">
                    {jogador.nome_curto || jogador.nome}
                  </span>
                  {pos && (
                    <span className={`text-[9px] font-bold px-1 py-0.5 rounded ${pos.cor}`}>
                      {pos.label}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* Salvar escalacao */}
      {/* ------------------------------------------------------------------ */}
      <div className="bg-copa-card border border-copa-border rounded-xl p-4 mb-6">
        <h3 className="text-white font-bold mb-3">Salvar Escalação</h3>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={nomeEscalacao}
            onChange={(e) => setNomeEscalacao(e.target.value)}
            placeholder="Nome da escalação"
            maxLength={60}
            className="flex-1 bg-copa-dark border border-copa-border rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-copa-green transition-colors"
          />
          <button
            onClick={handleSalvar}
            disabled={salvando}
            className="bg-copa-green text-white font-bold py-2 px-6 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 whitespace-nowrap"
          >
            {salvando ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Salvando...
              </>
            ) : (
              'Salvar Escalação'
            )}
          </button>
        </div>

        {/* Feedback */}
        {erroSalvar && (
          <p className="text-red-400 text-sm mt-2">{erroSalvar}</p>
        )}
        {salvo && (
          <p className="text-copa-green text-sm mt-2 font-semibold">
            Escalação salva com sucesso!
          </p>
        )}
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Escalacoes salvas */}
      {/* ------------------------------------------------------------------ */}
      {escalacoesSalvas.length > 0 && (
        <div className="bg-copa-card border border-copa-border rounded-xl p-4">
          <h3 className="text-white font-bold mb-3">Escalações Salvas</h3>
          <div className="space-y-2">
            {escalacoesSalvas.map((esc) => (
              <div
                key={esc.id}
                className="flex items-center gap-3 bg-copa-dark border border-copa-border rounded-lg px-3 py-2"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-semibold truncate">{esc.nome}</p>
                  <p className="text-gray-500 text-xs">{esc.formacao}</p>
                </div>
                <button
                  onClick={() => handleCarregarEscalacao(esc)}
                  className="text-copa-green text-xs font-bold hover:underline shrink-0"
                >
                  Carregar
                </button>
                <button
                  onClick={() => handleExcluir(esc.id)}
                  className="text-red-500 text-xs font-bold hover:underline shrink-0"
                >
                  Excluir
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* Modal mobile: escolher jogador para um slot */}
      {/* ------------------------------------------------------------------ */}
      {slotParaPreenchimento !== null && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-end sm:items-center justify-center p-4"
          onClick={() => setSlotPara(null)}
        >
          <div
            className="bg-copa-card border border-copa-border rounded-2xl w-full max-w-sm max-h-[70vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header modal */}
            <div className="flex items-center justify-between p-4 border-b border-copa-border">
              <div>
                <p className="text-white font-bold">Escolher Jogador</p>
                <p className="text-gray-400 text-xs">
                  Slot:{' '}
                  {(FORMACOES[formacao] ?? FORMACOES['4-3-3'])[slotParaPreenchimento]?.label}
                </p>
              </div>
              <button
                onClick={() => setSlotPara(null)}
                className="text-gray-400 hover:text-white text-xl leading-none"
              >
                ×
              </button>
            </div>

            {/* Lista de jogadores disponiveis */}
            <div className="overflow-y-auto flex-1 p-3 space-y-1">
              {jogadores
                .filter((j) => !titularIds.has(j.id))
                .map((jogador) => {
                  const pos = POS_LABEL[jogador.posicao]
                  return (
                    <button
                      key={jogador.id}
                      onClick={() => handleJogadorClick(jogador)}
                      className="w-full flex items-center gap-2 p-2 rounded-lg bg-copa-dark hover:bg-white/5 border border-transparent hover:border-copa-border text-left transition-colors"
                    >
                      <span className="text-white font-mono text-xs w-5 text-center">
                        {jogador.numero ?? '-'}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-semibold truncate">
                          {jogador.nome_curto || jogador.nome}
                        </p>
                        {jogador.clube && (
                          <p className="text-gray-500 text-xs truncate">{jogador.clube}</p>
                        )}
                      </div>
                      {pos && (
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${pos.cor}`}>
                          {pos.label}
                        </span>
                      )}
                    </button>
                  )
                })}
              {jogadores.filter((j) => !titularIds.has(j.id)).length === 0 && (
                <p className="text-gray-500 text-sm text-center py-4">
                  Todos os jogadores já foram escalados.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
