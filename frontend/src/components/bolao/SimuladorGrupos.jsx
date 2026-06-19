import { useState, useMemo } from 'react'
import { calcularClassificacaoPorGrupo } from '../../utils/chaveamento'

// Letras dos 12 grupos
const GRUPOS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L']

// ─── Stepper de gols ──────────────────────────────────────────────────────────

function StepperGols({ value, onChange, label }) {
  function decrement() {
    onChange(Math.max(0, value - 1))
  }
  function increment() {
    onChange(Math.min(20, value + 1))
  }
  function handleInput(e) {
    const v = parseInt(e.target.value, 10)
    if (!isNaN(v) && v >= 0 && v <= 20) onChange(v)
    else if (e.target.value === '') onChange(0)
  }

  return (
    <div className="flex items-center gap-1" aria-label={label}>
      <button
        type="button"
        onClick={decrement}
        className="w-7 h-7 rounded-md bg-[#1f1f1f] border border-copa-border text-gray-300 hover:bg-[#2a2a2a] hover:text-white transition-colors flex items-center justify-center text-sm font-bold select-none"
        aria-label="Diminuir"
      >
        −
      </button>
      <input
        type="number"
        min={0}
        max={20}
        value={value}
        onChange={handleInput}
        className="w-9 h-7 text-center bg-[#1f1f1f] border border-copa-border rounded-md text-white font-mono text-sm font-bold focus:outline-none focus:border-copa-yellow tabular-nums [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        aria-label={`Gols ${label}`}
      />
      <button
        type="button"
        onClick={increment}
        className="w-7 h-7 rounded-md bg-[#1f1f1f] border border-copa-border text-gray-300 hover:bg-[#2a2a2a] hover:text-white transition-colors flex items-center justify-center text-sm font-bold select-none"
        aria-label="Aumentar"
      >
        +
      </button>
    </div>
  )
}

// ─── Card de palpite de um jogo ───────────────────────────────────────────────

function CardPalpiteJogo({ jogo, palpite, onPalpiteChange }) {
  const golsA = palpite?.gols_a ?? ''
  const golsB = palpite?.gols_b ?? ''
  const preenchido = golsA !== '' && golsB !== ''

  // IDs e nomes das seleções — suporta objeto aninhado ou flat
  const nomeA  = jogo.selecao_a?.nome_pt  ?? jogo.selecao_a_nome  ?? '?'
  const nomeB  = jogo.selecao_b?.nome_pt  ?? jogo.selecao_b_nome  ?? '?'
  const flagA  = jogo.selecao_a?.bandeira_emoji ?? jogo.selecao_a_bandeira ?? '🏳'
  const flagB  = jogo.selecao_b?.bandeira_emoji ?? jogo.selecao_b_bandeira ?? '🏳'

  const currentA = preenchido ? Number(golsA) : 0
  const currentB = preenchido ? Number(golsB) : 0

  function setA(v) { onPalpiteChange(jogo.id, v, preenchido ? currentB : 0) }
  function setB(v) { onPalpiteChange(jogo.id, preenchido ? currentA : 0, v) }

  function handleEmpate() {
    // Define ambos para o máximo atual (ou 0 se sem palpite ainda)
    const val = preenchido ? Math.max(currentA, currentB) : 0
    onPalpiteChange(jogo.id, val, val)
  }

  return (
    <div
      className={`rounded-xl px-3 py-3 border transition-colors ${
        preenchido
          ? 'bg-copa-card border-copa-green/30'
          : 'bg-[#0f0f0f] border-copa-border/60'
      }`}
    >
      <div className="flex items-center gap-2">
        {/* Seleção A */}
        <div className="flex items-center gap-1.5 flex-1 min-w-0">
          <span className="text-xl leading-none flex-shrink-0">{flagA}</span>
          <span className="text-xs text-gray-300 truncate">{nomeA}</span>
        </div>

        {/* Steppers */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <StepperGols
            value={preenchido ? currentA : 0}
            onChange={setA}
            label={nomeA}
          />
          <span className="text-gray-600 font-mono text-sm px-0.5">X</span>
          <StepperGols
            value={preenchido ? currentB : 0}
            onChange={setB}
            label={nomeB}
          />
        </div>

        {/* Seleção B */}
        <div className="flex items-center gap-1.5 flex-1 min-w-0 justify-end">
          <span className="text-xs text-gray-300 truncate text-right">{nomeB}</span>
          <span className="text-xl leading-none flex-shrink-0">{flagB}</span>
        </div>
      </div>

      {/* Botão empate rápido */}
      <div className="flex justify-center mt-2">
        <button
          type="button"
          onClick={handleEmpate}
          title="Empate rápido"
          className="flex items-center gap-1 text-[10px] text-gray-600 hover:text-copa-yellow transition-colors px-2 py-0.5 rounded border border-copa-border/40 hover:border-copa-yellow/40"
        >
          <span className="text-xs font-mono font-bold">=</span>
          <span>Empate</span>
        </button>
      </div>
    </div>
  )
}

// ─── Mini tabela de classificação (tempo real) ────────────────────────────────

function MiniTabela({ selecoes }) {
  const temPalpites = selecoes.some(s => s.pts > 0 || s.j > 0)

  return (
    <div className="bg-[#0f0f0f] border border-copa-border/60 rounded-xl overflow-hidden">
      <div className="px-3 py-2 border-b border-copa-border/40 bg-[#141414]">
        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">
          Classificação simulada
        </p>
      </div>
      <table className="w-full text-xs">
        <thead>
          <tr className="text-gray-600 border-b border-copa-border/30">
            <th className="pl-3 pr-1 py-2 text-left w-6">#</th>
            <th className="px-1 py-2 text-left">Seleção</th>
            <th className="px-1 py-2 text-center w-8">Pts</th>
            <th className="px-1 py-2 text-center w-8">J</th>
            <th className="pr-3 pl-1 py-2 text-center w-10">SG</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-copa-border/20">
          {selecoes.map((s) => {
            // Cor da linha e indicador lateral
            let rowCls = ''
            let indicatorCls = 'bg-gray-700'
            if (temPalpites) {
              if (s.posicao <= 2) { rowCls = 'bg-green-950/40'; indicatorCls = 'bg-green-500' }
              else if (s.posicao === 3) { rowCls = 'bg-yellow-950/30'; indicatorCls = 'bg-yellow-500' }
            }

            const sgDisplay = temPalpites
              ? (s.sg > 0 ? `+${s.sg}` : String(s.sg))
              : '?'

            return (
              <tr key={s.id} className={`transition-colors ${rowCls}`}>
                {/* Posição com indicador */}
                <td className="pl-0 pr-1 py-2.5">
                  <div className="flex items-center">
                    <span className={`w-1 h-7 rounded-r mr-2 flex-shrink-0 ${indicatorCls}`} />
                    <span className="text-gray-500">{s.posicao}</span>
                  </div>
                </td>
                {/* Seleção */}
                <td className="px-1 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-base leading-none flex-shrink-0">{s.bandeira_emoji}</span>
                    <span className={`truncate ${s.posicao <= 2 && temPalpites ? 'text-green-300' : 'text-gray-300'}`}>
                      {s.nome_pt ?? s.nome}
                    </span>
                  </div>
                </td>
                {/* Pts */}
                <td className="px-1 py-2.5 text-center font-bold text-white">
                  {temPalpites ? s.pts : '?'}
                </td>
                {/* J */}
                <td className="px-1 py-2.5 text-center text-gray-400">
                  {s.j}
                </td>
                {/* SG */}
                <td className="pr-3 pl-1 py-2.5 text-center text-gray-400">
                  {sgDisplay}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {/* Legenda */}
      {temPalpites && (
        <div className="flex gap-3 px-3 py-2 border-t border-copa-border/30 bg-[#111]">
          <span className="flex items-center gap-1 text-[9px] text-gray-600">
            <span className="w-2 h-2 bg-green-500 rounded-sm flex-shrink-0" />
            Classificado
          </span>
          <span className="flex items-center gap-1 text-[9px] text-gray-600">
            <span className="w-2 h-2 bg-yellow-500 rounded-sm flex-shrink-0" />
            Disputa 3° melhor
          </span>
        </div>
      )}
    </div>
  )
}

// ─── Componente principal ─────────────────────────────────────────────────────

export default function SimuladorGrupos({
  grupos,
  jogosGrupo,
  palpites,
  onPalpiteChange,
  totalPalpites,
}) {
  const [grupoAtivo, setGrupoAtivo] = useState('A')

  // Calcula classificação em tempo real para todos os grupos
  const classificacaoPorGrupo = useMemo(() => {
    if (!grupos?.length || !jogosGrupo?.length) return {}
    return calcularClassificacaoPorGrupo(grupos, jogosGrupo, palpites)
  }, [grupos, jogosGrupo, palpites])

  // Dados do grupo ativo
  const grupoAtivoObj = useMemo(
    () => grupos?.find(g => g.grupo === grupoAtivo),
    [grupos, grupoAtivo]
  )

  const jogosDogGrupoAtivo = useMemo(
    () => jogosGrupo?.filter(j => j.grupo === grupoAtivo) ?? [],
    [jogosGrupo, grupoAtivo]
  )

  const classificacaoAtiva = classificacaoPorGrupo[grupoAtivo] ?? []

  // Fallback: se ainda não há classificação calculada, usa seleções do grupo em ordem original
  const selecoesExibidas = useMemo(() => {
    if (classificacaoAtiva.length > 0) return classificacaoAtiva
    const selecoes = grupoAtivoObj?.selecoes ?? []
    return selecoes.map((s, i) => ({ ...s, posicao: i + 1, pts: 0, sg: 0, gp: 0, gc: 0, j: 0 }))
  }, [classificacaoAtiva, grupoAtivoObj])

  if (!grupos?.length) {
    return (
      <div className="text-gray-500 text-sm text-center py-8">
        Carregando grupos...
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Cabeçalho com contador de palpites */}
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl text-copa-yellow tracking-wide">
          Fase de Grupos
        </h2>
        {totalPalpites !== undefined && (
          <span className="text-xs text-gray-500 bg-[#1a1a1a] border border-copa-border rounded-lg px-3 py-1">
            <span className="text-copa-yellow font-bold">{totalPalpites}</span>
            <span className="text-gray-600">/48</span>
            <span className="ml-1">palpites</span>
          </span>
        )}
      </div>

      {/* Tabs de grupos A-L */}
      <div className="overflow-x-auto">
        <div className="flex gap-1 min-w-max pb-1">
          {GRUPOS.map((letra) => {
            const ativo = letra === grupoAtivo
            // Conta quantos palpites foram feitos neste grupo
            const jogosDesteGrupo = jogosGrupo?.filter(j => j.grupo === letra) ?? []
            const palpitesFeitos = jogosDesteGrupo.filter(j => palpites[j.id] !== undefined).length
            const completo = palpitesFeitos === 6

            return (
              <button
                key={letra}
                onClick={() => setGrupoAtivo(letra)}
                className={`
                  relative px-3.5 py-2 rounded-lg text-sm font-bold transition-all
                  ${ativo
                    ? 'bg-copa-yellow text-copa-dark shadow-lg shadow-copa-yellow/20'
                    : 'bg-[#1a1a1a] text-gray-400 border border-copa-border hover:border-copa-yellow/40 hover:text-gray-200'
                  }
                `}
              >
                {letra}
                {/* Ponto verde se grupo completo */}
                {completo && !ativo && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-copa-green rounded-full border border-copa-dark" />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Conteúdo do grupo ativo */}
      <div key={grupoAtivo}>
        {/* Header do grupo */}
        <div className="flex items-center gap-2 mb-4">
          <h3 className="font-display text-xl text-copa-yellow tracking-widest">
            GRUPO {grupoAtivo}
          </h3>
          {grupoAtivoObj?.selecoes?.find(s => s.eh_cabeca_chave) && (
            <span className="text-2xl leading-none">
              {grupoAtivoObj.selecoes.find(s => s.eh_cabeca_chave).bandeira_emoji}
            </span>
          )}
        </div>

        {/* Layout responsivo: tabela + palpites */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Coluna esquerda: mini tabela de classificação */}
          <div>
            {selecoesExibidas.length > 0 ? (
              <MiniTabela selecoes={selecoesExibidas} />
            ) : (
              <div className="bg-[#0f0f0f] border border-copa-border/60 rounded-xl p-4 text-center text-gray-600 text-sm">
                Sem seleções neste grupo
              </div>
            )}
          </div>

          {/* Coluna direita: palpites dos 6 jogos */}
          <div className="space-y-2.5">
            {jogosDogGrupoAtivo.length > 0 ? (
              jogosDogGrupoAtivo.map((jogo) => (
                <CardPalpiteJogo
                  key={jogo.id}
                  jogo={jogo}
                  palpite={palpites[jogo.id]}
                  onPalpiteChange={onPalpiteChange}
                />
              ))
            ) : (
              <div className="bg-[#0f0f0f] border border-copa-border/60 rounded-xl p-4 text-center text-gray-600 text-sm">
                Sem jogos neste grupo
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
