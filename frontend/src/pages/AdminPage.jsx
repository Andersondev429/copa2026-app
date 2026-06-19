import { useState, useEffect, useCallback } from 'react'

const API_BASE = 'http://localhost:8000/api'

// ─── Helpers ────────────────────────────────────────────────────────────────

function toBrasilia(utcString) {
  if (!utcString) return '—'
  const date = new Date(utcString)
  return date.toLocaleString('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const FASES = [
  { key: 'todos', label: 'Todos' },
  { key: 'grupo', label: 'Grupos' },
  { key: 'oitavas', label: 'Oitavas' },
  { key: 'quartas', label: 'Quartas' },
  { key: 'semi', label: 'Semi' },
  { key: 'terceiro', label: 'Terceiro' },
  { key: 'final', label: 'Final' },
]

const STATUS_LABELS = {
  agendado: 'Agendado',
  em_andamento: 'Ao Vivo',
  encerrado: 'Encerrado',
}

const STATUS_BADGE = {
  agendado: 'bg-gray-700 text-gray-300',
  em_andamento: 'bg-green-900 text-green-400 animate-pulse',
  encerrado: 'bg-gray-800 text-gray-400',
}

const POS_COLOR = {
  GK: 'border-[#FFDF00]',
  DEF: 'border-[#002776]',
  MID: 'border-[#009C3B]',
  FWD: 'border-red-500',
}

// ─── Login Screen ────────────────────────────────────────────────────────────

function TelaLogin({ onLogin }) {
  const [key, setKey] = useState('')
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!key.trim()) return
    setCarregando(true)
    setErro(null)
    try {
      const res = await fetch(`${API_BASE}/admin/jogos`, {
        headers: { 'X-Admin-Key': key.trim() },
      })
      if (res.status === 403) {
        setErro('Chave incorreta')
        return
      }
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        setErro(body.error || `Erro ${res.status}`)
        return
      }
      sessionStorage.setItem('copa2026_admin_key', key.trim())
      onLogin(key.trim())
    } catch {
      setErro('Falha na conexão com o servidor')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="min-h-screen bg-copa-dark flex items-center justify-center px-4">
      <div className="bg-copa-card border border-copa-border rounded-2xl p-8 w-full max-w-sm shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="font-display text-4xl text-white tracking-widest">
            ⚙ COPA 2026
          </h1>
          <p className="text-[#A0A0A0] mt-2 text-sm">Acesso Admin</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[#A0A0A0] text-xs mb-1 uppercase tracking-wider">
              Chave de Acesso
            </label>
            <input
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="••••••••"
              autoFocus
              className="w-full bg-[#1a1a1a] border border-copa-border rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-copa-green transition-colors"
            />
          </div>

          {erro && (
            <p className="text-red-400 text-sm bg-red-950 border border-red-800 rounded-lg px-3 py-2">
              {erro}
            </p>
          )}

          <button
            type="submit"
            disabled={carregando || !key.trim()}
            className="w-full bg-copa-green text-white font-bold py-3 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {carregando ? 'Verificando...' : 'Entrar'}
          </button>
        </form>
      </div>
    </div>
  )
}

// ─── Edit Game Modal ─────────────────────────────────────────────────────────

function ModalEditarJogo({ jogo, adminKey, onSave, onCancel }) {
  const [gols_a, setGolsA] = useState(jogo.gols_a ?? '')
  const [gols_b, setGolsB] = useState(jogo.gols_b ?? '')
  const [penaltis_a, setPenaltisA] = useState(jogo.penaltis_a ?? '')
  const [penaltis_b, setPenaltisB] = useState(jogo.penaltis_b ?? '')
  const [status, setStatus] = useState(jogo.status)
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState(null)

  async function handleSalvar() {
    setSalvando(true)
    setErro(null)
    try {
      const payload = {
        status,
        gols_a: gols_a === '' ? null : Number(gols_a),
        gols_b: gols_b === '' ? null : Number(gols_b),
      }
      if (status === 'encerrado') {
        payload.penaltis_a = penaltis_a === '' ? null : Number(penaltis_a)
        payload.penaltis_b = penaltis_b === '' ? null : Number(penaltis_b)
      }
      const res = await fetch(`${API_BASE}/admin/jogos/${jogo.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'X-Admin-Key': adminKey,
        },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        setErro(body.error || `Erro ${res.status}`)
        return
      }
      const atualizado = await res.json()
      onSave(atualizado)
    } catch {
      setErro('Falha na conexão com o servidor')
    } finally {
      setSalvando(false)
    }
  }

  const inputCls =
    'bg-[#1a1a1a] border border-copa-border rounded-lg px-3 py-2 text-white focus:outline-none focus:border-copa-green transition-colors w-full'

  return (
    <div className="mt-3 bg-[#1a1a1a] border border-copa-border rounded-xl p-4 space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-[#A0A0A0] text-xs uppercase tracking-wider block mb-1">
            Gols {jogo.selecao_a?.nome_pt ?? 'Time A'}
          </label>
          <input
            type="number"
            min="0"
            max="30"
            value={gols_a}
            onChange={(e) => setGolsA(e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label className="text-[#A0A0A0] text-xs uppercase tracking-wider block mb-1">
            Gols {jogo.selecao_b?.nome_pt ?? 'Time B'}
          </label>
          <input
            type="number"
            min="0"
            max="30"
            value={gols_b}
            onChange={(e) => setGolsB(e.target.value)}
            className={inputCls}
          />
        </div>
      </div>

      {status === 'encerrado' && (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-[#A0A0A0] text-xs uppercase tracking-wider block mb-1">
              Pênaltis {jogo.selecao_a?.nome_pt ?? 'Time A'}
            </label>
            <input
              type="number"
              min="0"
              max="20"
              value={penaltis_a}
              onChange={(e) => setPenaltisA(e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="text-[#A0A0A0] text-xs uppercase tracking-wider block mb-1">
              Pênaltis {jogo.selecao_b?.nome_pt ?? 'Time B'}
            </label>
            <input
              type="number"
              min="0"
              max="20"
              value={penaltis_b}
              onChange={(e) => setPenaltisB(e.target.value)}
              className={inputCls}
            />
          </div>
        </div>
      )}

      <div>
        <label className="text-[#A0A0A0] text-xs uppercase tracking-wider block mb-1">
          Status
        </label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className={inputCls}
        >
          <option value="agendado">Agendado</option>
          <option value="em_andamento">Em andamento</option>
          <option value="encerrado">Encerrado</option>
        </select>
      </div>

      {erro && (
        <p className="text-red-400 text-sm bg-red-950 border border-red-800 rounded-lg px-3 py-2">
          {erro}
        </p>
      )}

      <div className="flex gap-3">
        <button
          onClick={handleSalvar}
          disabled={salvando}
          className="bg-copa-green text-white font-bold py-2 px-5 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
        >
          {salvando ? 'Salvando...' : 'Salvar'}
        </button>
        <button
          onClick={onCancel}
          className="bg-transparent border border-copa-border text-[#A0A0A0] font-bold py-2 px-5 rounded-lg hover:border-gray-500 transition-colors"
        >
          Cancelar
        </button>
      </div>
    </div>
  )
}

// ─── Aba Jogos ────────────────────────────────────────────────────────────────

function AbaJogos({ adminKey }) {
  const [jogos, setJogos] = useState([])
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState(null)
  const [faseAtiva, setFaseAtiva] = useState('todos')
  const [busca, setBusca] = useState('')
  const [jogoEditando, setJogoEditando] = useState(null)
  const [feedbackId, setFeedbackId] = useState(null)

  const carregar = useCallback(async () => {
    setCarregando(true)
    setErro(null)
    try {
      const res = await fetch(`${API_BASE}/admin/jogos`, {
        headers: { 'X-Admin-Key': adminKey },
      })
      if (!res.ok) throw new Error(`Erro ${res.status}`)
      const data = await res.json()
      setJogos(Array.isArray(data) ? data : data.jogos ?? [])
    } catch {
      setErro('Não foi possível carregar os jogos.')
    } finally {
      setCarregando(false)
    }
  }, [adminKey])

  useEffect(() => {
    carregar()
  }, [carregar])

  const jogosFiltrados = jogos.filter((j) => {
    const faseOk = faseAtiva === 'todos' || j.fase === faseAtiva
    const buscaNorm = busca.toLowerCase()
    const buscaOk =
      !busca ||
      j.selecao_a?.nome_pt?.toLowerCase().includes(buscaNorm) ||
      j.selecao_b?.nome_pt?.toLowerCase().includes(buscaNorm) ||
      j.selecao_a?.nome?.toLowerCase().includes(buscaNorm) ||
      j.selecao_b?.nome?.toLowerCase().includes(buscaNorm)
    return faseOk && buscaOk
  })

  function handleSalvo(atualizado) {
    setJogos((prev) =>
      prev.map((j) => (j.id === atualizado.id ? atualizado : j))
    )
    setJogoEditando(null)
    setFeedbackId(atualizado.id)
    setTimeout(() => setFeedbackId(null), 2000)
  }

  if (carregando) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-4 border-copa-green border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (erro) {
    return (
      <div className="text-center py-16">
        <p className="text-red-400 mb-4">{erro}</p>
        <button
          onClick={carregar}
          className="bg-copa-green text-white font-bold py-2 px-6 rounded-lg hover:bg-green-700 transition-colors"
        >
          Tentar novamente
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Phase tabs */}
        <div className="flex flex-wrap gap-1">
          {FASES.map((f) => (
            <button
              key={f.key}
              onClick={() => setFaseAtiva(f.key)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                faseAtiva === f.key
                  ? 'bg-copa-green text-white'
                  : 'bg-copa-card border border-copa-border text-[#A0A0A0] hover:border-copa-green hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="Buscar seleção..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="sm:ml-auto bg-copa-card border border-copa-border rounded-lg px-4 py-1.5 text-white placeholder-gray-600 focus:outline-none focus:border-copa-green transition-colors text-sm w-full sm:w-56"
        />
      </div>

      {/* Count */}
      <p className="text-[#A0A0A0] text-sm">
        {jogosFiltrados.length} jogo{jogosFiltrados.length !== 1 ? 's' : ''}
      </p>

      {/* Game list */}
      <div className="space-y-2">
        {jogosFiltrados.length === 0 ? (
          <p className="text-center text-[#A0A0A0] py-10">
            Nenhum jogo encontrado.
          </p>
        ) : (
          jogosFiltrados.map((jogo) => {
            const editando = jogoEditando === jogo.id
            const comFeedback = feedbackId === jogo.id
            return (
              <div
                key={jogo.id}
                className={`bg-copa-card border rounded-xl p-4 transition-all duration-500 ${
                  comFeedback ? 'border-copa-green' : 'border-copa-border'
                }`}
              >
                {/* Header row */}
                <div className="flex items-center gap-3 flex-wrap">
                  {/* Teams & score */}
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span className="text-xl">{jogo.selecao_a?.bandeira_emoji ?? '🏳'}</span>
                    <span className="text-white font-medium truncate max-w-[100px]">
                      {jogo.selecao_a?.nome_pt ?? '—'}
                    </span>

                    <span className="font-mono text-copa-yellow font-bold text-lg mx-1 whitespace-nowrap">
                      {jogo.gols_a != null ? jogo.gols_a : '—'}
                      {' × '}
                      {jogo.gols_b != null ? jogo.gols_b : '—'}
                    </span>

                    <span className="text-white font-medium truncate max-w-[100px]">
                      {jogo.selecao_b?.nome_pt ?? '—'}
                    </span>
                    <span className="text-xl">{jogo.selecao_b?.bandeira_emoji ?? '🏳'}</span>
                  </div>

                  {/* Right side: badge + edit */}
                  <div className="flex items-center gap-2 ml-auto shrink-0">
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full whitespace-nowrap ${STATUS_BADGE[jogo.status]}`}
                    >
                      {STATUS_LABELS[jogo.status] ?? jogo.status}
                    </span>
                    <button
                      onClick={() =>
                        setJogoEditando(editando ? null : jogo.id)
                      }
                      title="Editar jogo"
                      className="text-[#A0A0A0] hover:text-copa-gold transition-colors p-1"
                    >
                      ✏️
                    </button>
                  </div>
                </div>

                {/* Sub-info */}
                <div className="mt-1 text-xs text-[#A0A0A0] flex flex-wrap gap-x-3 gap-y-0.5">
                  <span>{toBrasilia(jogo.data_hora_utc)}</span>
                  {jogo.estadio && <span>• {jogo.estadio}</span>}
                  {jogo.cidade && <span>• {jogo.cidade}</span>}
                  {jogo.grupo && <span>• Grupo {jogo.grupo}</span>}
                </div>

                {/* Inline edit panel */}
                {editando && (
                  <ModalEditarJogo
                    jogo={jogo}
                    adminKey={adminKey}
                    onSave={handleSalvo}
                    onCancel={() => setJogoEditando(null)}
                  />
                )}
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

// ─── Aba Jogadores ───────────────────────────────────────────────────────────

const formInicial = {
  numero: '',
  nome: '',
  nome_curto: '',
  posicao: 'GK',
  clube: '',
  idade: '',
  eh_capitao: false,
}

function AbaJogadores({ adminKey, selecoes }) {
  const [selecaoAtiva, setSelecaoAtiva] = useState('')
  const [jogadores, setJogadores] = useState([])
  const [carregandoJogadores, setCarregandoJogadores] = useState(false)
  const [erroJogadores, setErroJogadores] = useState(null)
  const [confirmandoId, setConfirmandoId] = useState(null)
  const [removendoId, setRemovendoId] = useState(null)
  const [form, setForm] = useState(formInicial)
  const [adicionando, setAdicionando] = useState(false)
  const [erroForm, setErroForm] = useState(null)
  const [sucessoForm, setSucessoForm] = useState(false)

  async function carregarJogadores(selecaoId) {
    if (!selecaoId) return
    setCarregandoJogadores(true)
    setErroJogadores(null)
    try {
      const res = await fetch(`${API_BASE}/selecoes/${selecaoId}/jogadores`, {
        headers: { 'X-Admin-Key': adminKey },
      })
      if (!res.ok) throw new Error(`Erro ${res.status}`)
      const data = await res.json()
      setJogadores(Array.isArray(data) ? data : data.jogadores ?? [])
    } catch {
      setErroJogadores('Não foi possível carregar os jogadores.')
    } finally {
      setCarregandoJogadores(false)
    }
  }

  function handleSelecaoChange(e) {
    setSelecaoAtiva(e.target.value)
    setJogadores([])
    setErroJogadores(null)
    carregarJogadores(e.target.value)
  }

  async function handleRemover(jogadorId) {
    setRemovendoId(jogadorId)
    try {
      const res = await fetch(`${API_BASE}/admin/jogadores/${jogadorId}`, {
        method: 'DELETE',
        headers: { 'X-Admin-Key': adminKey },
      })
      if (!res.ok) throw new Error(`Erro ${res.status}`)
      setJogadores((prev) => prev.filter((j) => j.id !== jogadorId))
      setConfirmandoId(null)
    } catch {
      // fail silently, let user retry
    } finally {
      setRemovendoId(null)
    }
  }

  function handleFormChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleAdicionar(e) {
    e.preventDefault()
    if (!form.nome.trim() || !form.posicao || !selecaoAtiva) {
      setErroForm('Nome e posição são obrigatórios.')
      return
    }
    setAdicionando(true)
    setErroForm(null)
    setSucessoForm(false)
    try {
      const payload = {
        selecao_id: Number(selecaoAtiva),
        numero: form.numero === '' ? null : Number(form.numero),
        nome: form.nome.trim(),
        nome_curto: form.nome_curto.trim() || null,
        posicao: form.posicao,
        clube: form.clube.trim() || null,
        idade: form.idade === '' ? null : Number(form.idade),
        eh_capitao: form.eh_capitao ? 1 : 0,
      }
      const res = await fetch(`${API_BASE}/admin/jogadores`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Admin-Key': adminKey,
        },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        setErroForm(body.error || `Erro ${res.status}`)
        return
      }
      setForm(formInicial)
      setSucessoForm(true)
      setTimeout(() => setSucessoForm(false), 3000)
      carregarJogadores(selecaoAtiva)
    } catch {
      setErroForm('Falha na conexão com o servidor')
    } finally {
      setAdicionando(false)
    }
  }

  const inputCls =
    'bg-[#1a1a1a] border border-copa-border rounded-lg px-3 py-2 text-white focus:outline-none focus:border-copa-green transition-colors w-full text-sm'

  return (
    <div className="space-y-6">
      {/* Team selector */}
      <div>
        <label className="text-[#A0A0A0] text-xs uppercase tracking-wider block mb-1">
          Seleção
        </label>
        <select
          value={selecaoAtiva}
          onChange={handleSelecaoChange}
          className={`${inputCls} max-w-xs`}
        >
          <option value="">Escolha uma seleção...</option>
          {selecoes.map((s) => (
            <option key={s.id} value={s.id}>
              {s.bandeira_emoji} {s.nome_pt}
            </option>
          ))}
        </select>
      </div>

      {/* Player list */}
      {selecaoAtiva && (
        <>
          {carregandoJogadores ? (
            <div className="flex items-center justify-center py-10">
              <div className="w-7 h-7 border-4 border-copa-green border-t-transparent rounded-full animate-spin" />
            </div>
          ) : erroJogadores ? (
            <p className="text-red-400 text-sm">{erroJogadores}</p>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-copa-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-copa-card text-[#A0A0A0] text-xs uppercase tracking-wider">
                    <th className="px-4 py-3 text-left">#</th>
                    <th className="px-4 py-3 text-left">Nome</th>
                    <th className="px-4 py-3 text-left">Pos.</th>
                    <th className="px-4 py-3 text-left hidden sm:table-cell">Clube</th>
                    <th className="px-4 py-3 text-left hidden sm:table-cell">Idade</th>
                    <th className="px-4 py-3 text-center">Cap.</th>
                    <th className="px-4 py-3 text-center">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {jogadores.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center text-[#A0A0A0] py-8">
                        Nenhum jogador cadastrado.
                      </td>
                    </tr>
                  ) : (
                    jogadores.map((j) => (
                      <tr
                        key={j.id}
                        className={`border-t border-copa-border border-l-4 ${POS_COLOR[j.posicao] ?? 'border-gray-700'} hover:bg-[#1a1a1a] transition-colors`}
                      >
                        <td className="px-4 py-3 text-[#A0A0A0] font-mono">
                          {j.numero ?? '—'}
                        </td>
                        <td className="px-4 py-3 text-white font-medium">
                          {j.nome}
                          {j.nome_curto && (
                            <span className="text-[#A0A0A0] text-xs ml-1">
                              ({j.nome_curto})
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <span className="font-mono text-copa-yellow font-semibold">
                            {j.posicao}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-[#A0A0A0] hidden sm:table-cell">
                          {j.clube ?? '—'}
                        </td>
                        <td className="px-4 py-3 text-[#A0A0A0] hidden sm:table-cell">
                          {j.idade ?? '—'}
                        </td>
                        <td className="px-4 py-3 text-center">
                          {j.eh_capitao ? (
                            <span title="Capitão" className="text-copa-yellow">
                              C
                            </span>
                          ) : (
                            <span className="text-[#3a3a3a]">—</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-center">
                          {confirmandoId === j.id ? (
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => handleRemover(j.id)}
                                disabled={removendoId === j.id}
                                className="text-red-400 hover:text-red-300 font-bold text-xs disabled:opacity-50"
                              >
                                {removendoId === j.id ? '...' : 'Confirmar'}
                              </button>
                              <button
                                onClick={() => setConfirmandoId(null)}
                                className="text-[#A0A0A0] hover:text-white text-xs"
                              >
                                Cancelar
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setConfirmandoId(j.id)}
                              title="Remover jogador"
                              className="text-[#A0A0A0] hover:text-red-400 transition-colors font-bold text-base leading-none"
                            >
                              ✕
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Add player form */}
          <div className="bg-copa-card border border-copa-border rounded-xl p-5">
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Adicionar Jogador
            </h3>
            <form onSubmit={handleAdicionar} className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="text-[#A0A0A0] text-xs uppercase tracking-wider block mb-1">
                    Número
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="99"
                    value={form.numero}
                    onChange={(e) => handleFormChange('numero', e.target.value)}
                    className={inputCls}
                  />
                </div>
                <div className="col-span-2 sm:col-span-2">
                  <label className="text-[#A0A0A0] text-xs uppercase tracking-wider block mb-1">
                    Nome <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.nome}
                    onChange={(e) => handleFormChange('nome', e.target.value)}
                    required
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="text-[#A0A0A0] text-xs uppercase tracking-wider block mb-1">
                    Posição <span className="text-red-400">*</span>
                  </label>
                  <select
                    value={form.posicao}
                    onChange={(e) => handleFormChange('posicao', e.target.value)}
                    required
                    className={inputCls}
                  >
                    <option value="GK">GK</option>
                    <option value="DEF">DEF</option>
                    <option value="MID">MID</option>
                    <option value="FWD">FWD</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-[#A0A0A0] text-xs uppercase tracking-wider block mb-1">
                    Nome Curto
                  </label>
                  <input
                    type="text"
                    value={form.nome_curto}
                    onChange={(e) => handleFormChange('nome_curto', e.target.value)}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="text-[#A0A0A0] text-xs uppercase tracking-wider block mb-1">
                    Clube
                  </label>
                  <input
                    type="text"
                    value={form.clube}
                    onChange={(e) => handleFormChange('clube', e.target.value)}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="text-[#A0A0A0] text-xs uppercase tracking-wider block mb-1">
                    Idade
                  </label>
                  <input
                    type="number"
                    min="14"
                    max="50"
                    value={form.idade}
                    onChange={(e) => handleFormChange('idade', e.target.value)}
                    className={inputCls}
                  />
                </div>
              </div>

              <label className="flex items-center gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={form.eh_capitao}
                  onChange={(e) => handleFormChange('eh_capitao', e.target.checked)}
                  className="w-4 h-4 rounded accent-copa-green"
                />
                <span className="text-[#A0A0A0] text-sm">Capitão da seleção</span>
              </label>

              {erroForm && (
                <p className="text-red-400 text-sm bg-red-950 border border-red-800 rounded-lg px-3 py-2">
                  {erroForm}
                </p>
              )}

              {sucessoForm && (
                <p className="text-green-400 text-sm bg-green-950 border border-green-800 rounded-lg px-3 py-2">
                  Jogador adicionado com sucesso!
                </p>
              )}

              <button
                type="submit"
                disabled={adicionando}
                className="bg-copa-green text-white font-bold py-2 px-6 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {adicionando ? 'Adicionando...' : 'Adicionar Jogador'}
              </button>
            </form>
          </div>
        </>
      )}

      {!selecaoAtiva && (
        <p className="text-[#A0A0A0] text-sm py-4">
          Selecione uma seleção para gerenciar os jogadores.
        </p>
      )}
    </div>
  )
}

// ─── Main Admin Panel ─────────────────────────────────────────────────────────

export default function AdminPage() {
  const [adminKey, setAdminKey] = useState(
    () => sessionStorage.getItem('copa2026_admin_key') || ''
  )
  const [autenticado, setAutenticado] = useState(false)
  const [abaAtiva, setAbaAtiva] = useState('jogos')
  const [selecoes, setSelecoes] = useState([])

  // Auto-login if key is already stored
  useEffect(() => {
    const saved = sessionStorage.getItem('copa2026_admin_key')
    if (saved) {
      // Validate the saved key silently
      fetch(`${API_BASE}/admin/jogos`, {
        headers: { 'X-Admin-Key': saved },
      })
        .then((res) => {
          if (res.ok) {
            setAdminKey(saved)
            setAutenticado(true)
            carregarSelecoes(saved)
          } else {
            sessionStorage.removeItem('copa2026_admin_key')
          }
        })
        .catch(() => {
          sessionStorage.removeItem('copa2026_admin_key')
        })
    }
  }, [])

  async function carregarSelecoes(key) {
    try {
      const res = await fetch(`${API_BASE}/selecoes`, {
        headers: { 'X-Admin-Key': key },
      })
      if (res.ok) {
        const data = await res.json()
        setSelecoes(Array.isArray(data) ? data : data.selecoes ?? [])
      }
    } catch {
      // non-critical, user can still use the Jogos tab
    }
  }

  function handleLogin(key) {
    setAdminKey(key)
    setAutenticado(true)
    carregarSelecoes(key)
  }

  function handleSair() {
    sessionStorage.removeItem('copa2026_admin_key')
    setAdminKey('')
    setAutenticado(false)
    setSelecoes([])
    setAbaAtiva('jogos')
  }

  if (!autenticado) {
    return <TelaLogin onLogin={handleLogin} />
  }

  return (
    <div className="min-h-screen bg-copa-dark text-white font-body">
      {/* Top bar */}
      <header className="bg-copa-card border-b border-copa-green sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <h1 className="font-display text-2xl tracking-widest text-white">
            ⚙ COPA 2026 — ADMIN
          </h1>
          <button
            onClick={handleSair}
            className="text-[#A0A0A0] hover:text-white text-sm font-medium border border-copa-border hover:border-gray-500 rounded-lg px-4 py-1.5 transition-colors"
          >
            Sair
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-copa-card border-b border-copa-border">
        <div className="max-w-6xl mx-auto px-4 flex gap-0">
          {[
            { key: 'jogos', label: 'Jogos' },
            { key: 'jogadores', label: 'Jogadores' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setAbaAtiva(tab.key)}
              className={`px-6 py-3 text-sm font-semibold border-b-2 transition-colors ${
                abaAtiva === tab.key
                  ? 'border-copa-green text-copa-green'
                  : 'border-transparent text-[#A0A0A0] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {abaAtiva === 'jogos' && <AbaJogos adminKey={adminKey} />}
        {abaAtiva === 'jogadores' && (
          <AbaJogadores adminKey={adminKey} selecoes={selecoes} />
        )}
      </main>
    </div>
  )
}
