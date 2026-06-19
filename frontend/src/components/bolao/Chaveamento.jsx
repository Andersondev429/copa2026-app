
// ─── Utilitário: determina vencedor de um confronto KO ────────────────────────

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

// ─── Componente de Jogo no Bracket ────────────────────────────────────────────

function JogoKO({ selecaoA, selecaoB, palpite, onChange, label, destacado }) {
  const ga = palpite?.gols_a ?? ''
  const gb = palpite?.gols_b ?? ''
  const pa = palpite?.pen_a ?? ''
  const pb = palpite?.pen_b ?? ''
  const prorrogacao = palpite?.prorrogacao ?? false

  const vencedor = getVencedor(selecaoA, selecaoB, palpite)

  function isVencedorA() { return vencedor && selecaoA && vencedor.id === selecaoA.id }
  function isVencedorB() { return vencedor && selecaoB && selecaoB.id && vencedor.id === selecaoB.id }

  function handleGoal(lado, val) {
    const num = val === '' ? null : Math.max(0, Math.min(20, Number(val)))
    if (lado === 'a') onChange('gols_a', num)
    else onChange('gols_b', num)
  }

  function handlePen(lado, val) {
    const num = val === '' ? null : Math.max(0, Math.min(20, Number(val)))
    if (lado === 'a') onChange('pen_a', num)
    else onChange('pen_b', num)
  }

  const placeholderA = selecaoA ? null : 'A definir'
  const placeholderB = selecaoB ? null : 'A definir'

  return (
    <div
      className={`
        rounded-xl border transition-all w-48 flex-shrink-0
        ${destacado
          ? 'border-copa-yellow/50 shadow-lg shadow-copa-yellow/10 bg-[#1a1600]'
          : 'border-copa-border bg-copa-card'
        }
      `}
    >
      {/* Label da rodada */}
      <div className={`px-2.5 py-1.5 border-b ${destacado ? 'border-copa-yellow/30' : 'border-copa-border/50'} flex items-center justify-between`}>
        <span className={`text-[10px] font-bold uppercase tracking-widest ${destacado ? 'text-copa-yellow' : 'text-gray-600'}`}>
          {label}
        </span>
        {/* Toggle prorrogação */}
        <button
          type="button"
          title="Prorrogação / Pênaltis"
          onClick={() => onChange('prorrogacao', !prorrogacao)}
          className={`
            text-[9px] px-1.5 py-0.5 rounded border transition-colors font-medium
            ${prorrogacao
              ? 'bg-copa-blue/60 border-copa-blue text-blue-300'
              : 'border-copa-border/50 text-gray-600 hover:text-gray-400 hover:border-gray-600'
            }
          `}
        >
          PRORR
        </button>
      </div>

      {/* Time A */}
      <div
        className={`
          flex items-center gap-1.5 px-2.5 py-2 border-b border-copa-border/30
          ${isVencedorA() ? 'bg-copa-green/10' : ''}
        `}
      >
        {selecaoA ? (
          <>
            <span className="text-base leading-none flex-shrink-0">{selecaoA.bandeira_emoji || '🏳'}</span>
            <span className={`text-xs flex-1 truncate ${isVencedorA() ? 'text-green-300 font-bold' : 'text-gray-300'}`}>
              {selecaoA.nome_pt ?? selecaoA.nome ?? '?'}
            </span>
          </>
        ) : (
          <span className="text-xs text-gray-600 flex-1 italic">{placeholderA}</span>
        )}
        <input
          type="number"
          min={0}
          max={20}
          value={ga}
          onChange={e => handleGoal('a', e.target.value)}
          disabled={!selecaoA || !selecaoB}
          placeholder="–"
          className="w-8 h-6 text-center bg-[#1f1f1f] border border-copa-border rounded text-white font-mono text-sm font-bold focus:outline-none focus:border-copa-yellow tabular-nums [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none disabled:opacity-30 disabled:cursor-not-allowed"
        />
      </div>

      {/* Time B */}
      <div
        className={`
          flex items-center gap-1.5 px-2.5 py-2
          ${isVencedorB() ? 'bg-copa-green/10' : ''}
        `}
      >
        {selecaoB ? (
          <>
            <span className="text-base leading-none flex-shrink-0">{selecaoB.bandeira_emoji || '🏳'}</span>
            <span className={`text-xs flex-1 truncate ${isVencedorB() ? 'text-green-300 font-bold' : 'text-gray-300'}`}>
              {selecaoB.nome_pt ?? selecaoB.nome ?? '?'}
            </span>
          </>
        ) : (
          <span className="text-xs text-gray-600 flex-1 italic">{placeholderB}</span>
        )}
        <input
          type="number"
          min={0}
          max={20}
          value={gb}
          onChange={e => handleGoal('b', e.target.value)}
          disabled={!selecaoA || !selecaoB}
          placeholder="–"
          className="w-8 h-6 text-center bg-[#1f1f1f] border border-copa-border rounded text-white font-mono text-sm font-bold focus:outline-none focus:border-copa-yellow tabular-nums [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none disabled:opacity-30 disabled:cursor-not-allowed"
        />
      </div>

      {/* Pênaltis (só quando prorrogação ativa) */}
      {prorrogacao && (
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-copa-blue/10 border-t border-copa-blue/20 rounded-b-xl">
          <span className="text-[9px] text-blue-400 uppercase tracking-wider flex-1">Pen.</span>
          <input
            type="number"
            min={0}
            max={20}
            value={pa}
            onChange={e => handlePen('a', e.target.value)}
            placeholder="–"
            className="w-8 h-6 text-center bg-[#1f1f1f] border border-copa-blue/40 rounded text-blue-300 font-mono text-sm font-bold focus:outline-none focus:border-copa-blue tabular-nums [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />
          <span className="text-gray-600 font-mono text-xs">–</span>
          <input
            type="number"
            min={0}
            max={20}
            value={pb}
            onChange={e => handlePen('b', e.target.value)}
            placeholder="–"
            className="w-8 h-6 text-center bg-[#1f1f1f] border border-copa-blue/40 rounded text-blue-300 font-mono text-sm font-bold focus:outline-none focus:border-copa-blue tabular-nums [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />
        </div>
      )}
    </div>
  )
}

// ─── Coluna do bracket ─────────────────────────────────────────────────────────

function ColunaBracket({ titulo, jogos, palpitesRodada, onPalpite, rodada, rodadaDestaque, isArray }) {
  const destaque = rodada === rodadaDestaque

  return (
    <div className="flex flex-col flex-shrink-0">
      {/* Título da coluna */}
      <div className={`
        text-center mb-3 py-1.5 px-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors
        ${destaque
          ? 'bg-copa-yellow/20 text-copa-yellow border border-copa-yellow/30'
          : 'text-gray-600'
        }
      `}>
        {titulo}
      </div>

      {/* Jogos com espaçamento proporcional */}
      <div className="flex flex-col flex-1 justify-around gap-3">
        {jogos.map((jogo, idx) => {
          const palpite = isArray
            ? (palpitesRodada?.[idx] ?? null)
            : palpitesRodada

          return (
            <div key={idx} className="flex items-center justify-center">
              <JogoKO
                selecaoA={jogo?.selecaoA ?? null}
                selecaoB={jogo?.selecaoB ?? null}
                palpite={palpite}
                onChange={(campo, valor) => onPalpite(rodada, idx, campo, valor)}
                label={jogo?.label ?? `${titulo} ${idx + 1}`}
                destacado={destaque}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── Destaque do Campeão ───────────────────────────────────────────────────────

function Campeao({ selecao }) {
  return (
    <div className="flex flex-col items-center justify-center flex-shrink-0 px-4 min-w-[120px]">
      <div className="text-center mb-3 py-1.5 px-3 rounded-lg text-xs font-bold uppercase tracking-widest text-copa-gold">
        Campeão
      </div>
      <div className={`
        flex flex-col items-center gap-2 p-4 rounded-xl border
        ${selecao
          ? 'bg-[#1a1200] border-copa-gold shadow-lg shadow-copa-gold/20'
          : 'bg-copa-card border-copa-border'
        }
      `}>
        <span className="text-4xl">🏆</span>
        {selecao ? (
          <>
            <span className="text-3xl leading-none">{selecao.bandeira_emoji || '🏳'}</span>
            <span className="text-copa-gold font-display text-lg tracking-wide text-center leading-tight">
              {selecao.nome_pt ?? selecao.nome}
            </span>
          </>
        ) : (
          <span className="text-xs text-gray-600 italic text-center leading-tight">
            A definir
          </span>
        )}
      </div>
    </div>
  )
}

// ─── Componente principal: Chaveamento ────────────────────────────────────────

/**
 * Bracket visual horizontal das fases eliminatórias.
 *
 * Props:
 * - oitavas: Array[16] de { id, label, selecaoA, selecaoB }
 * - quartas: Array[8]  de { selecaoA, selecaoB }
 * - semis:   Array[4]  de { selecaoA, selecaoB }
 * - final:   { selecaoA, selecaoB }
 * - terceiro:{ selecaoA, selecaoB }
 * - palpitesKO: {
 *     oitavas: Array[16],
 *     quartas: Array[8],
 *     semi:    Array[4],
 *     final:   Object,
 *     terceiro:Object,
 *   }
 * - onPalpiteKO(rodada, idx, campo, valor)
 * - rodadaDestaque: 'oitavas'|'quartas'|'semi'|'final'|'terceiro'
 */
export default function Chaveamento({
  oitavas = [],
  quartas = [],
  semis = [],
  final = {},
  terceiro = {},
  palpitesKO,
  onPalpiteKO,
  rodadaDestaque = 'oitavas',
}) {
  // Determina vencedor da final (campeão)
  const finalPalpite = palpitesKO?.final ?? null
  const campeao = getVencedor(final?.selecaoA, final?.selecaoB, finalPalpite)

  // Divide oitavas em dois lados para melhor alinhamento visual
  const oitavaEsquerda = oitavas.slice(0, 8)
  const oitavaDireita  = oitavas.slice(8, 16)

  // Junta os dois lados em uma única coluna intercalada por um divisor central
  // Para simplificar o layout scroll, exibe todos os 16 em sequência com divisor visual

  return (
    <div className="space-y-3">
      {/* Aviso quando times ainda não definidos */}
      {oitavas.every(o => !o.selecaoA && !o.selecaoB) && (
        <div className="bg-[#1a1200] border border-copa-yellow/20 rounded-xl px-4 py-3 text-xs text-copa-yellow/80 text-center">
          Preencha os palpites da fase de grupos para ver as seleções classificadas.
        </div>
      )}

      {/* Bracket em scroll horizontal */}
      <div className="overflow-x-auto pb-4 -mx-2 px-2">
        <div className="flex gap-6 min-w-max">

          {/* ── Oitavas (lado esquerdo 0-7) ── */}
          <div className="flex flex-col flex-shrink-0">
            <div className={`
              text-center mb-3 py-1.5 px-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors
              ${rodadaDestaque === 'oitavas'
                ? 'bg-copa-yellow/20 text-copa-yellow border border-copa-yellow/30'
                : 'text-gray-600'
              }
            `}>
              Oitavas
            </div>
            <div className="flex flex-col gap-3">
              {oitavaEsquerda.map((jogo, idx) => (
                <div key={idx} className="flex items-center justify-center">
                  <JogoKO
                    selecaoA={jogo?.selecaoA ?? null}
                    selecaoB={jogo?.selecaoB ?? null}
                    palpite={palpitesKO?.oitavas?.[idx] ?? null}
                    onChange={(campo, valor) => onPalpiteKO('oitavas', idx, campo, valor)}
                    label={jogo?.label ?? `R${idx + 1}`}
                    destacado={rodadaDestaque === 'oitavas'}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* ── Quartas (lado esquerdo Q0-Q3) ── */}
          <div className="flex flex-col flex-shrink-0 justify-around">
            <div className={`
              text-center mb-3 py-1.5 px-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors
              ${rodadaDestaque === 'quartas'
                ? 'bg-copa-yellow/20 text-copa-yellow border border-copa-yellow/30'
                : 'text-gray-600'
              }
            `}>
              Quartas
            </div>
            <div className="flex flex-col gap-6 flex-1 justify-around">
              {quartas.slice(0, 4).map((jogo, idx) => (
                <div key={idx} className="flex items-center justify-center">
                  <JogoKO
                    selecaoA={jogo?.selecaoA ?? null}
                    selecaoB={jogo?.selecaoB ?? null}
                    palpite={palpitesKO?.quartas?.[idx] ?? null}
                    onChange={(campo, valor) => onPalpiteKO('quartas', idx, campo, valor)}
                    label={`QF${idx + 1}`}
                    destacado={rodadaDestaque === 'quartas'}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* ── Semis (S0-S1) ── */}
          <div className="flex flex-col flex-shrink-0 justify-around">
            <div className={`
              text-center mb-3 py-1.5 px-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors
              ${rodadaDestaque === 'semi'
                ? 'bg-copa-yellow/20 text-copa-yellow border border-copa-yellow/30'
                : 'text-gray-600'
              }
            `}>
              Semifinais
            </div>
            <div className="flex flex-col gap-8 flex-1 justify-around">
              {semis.slice(0, 2).map((jogo, idx) => (
                <div key={idx} className="flex items-center justify-center">
                  <JogoKO
                    selecaoA={jogo?.selecaoA ?? null}
                    selecaoB={jogo?.selecaoB ?? null}
                    palpite={palpitesKO?.semi?.[idx] ?? null}
                    onChange={(campo, valor) => onPalpiteKO('semi', idx, campo, valor)}
                    label={`SF${idx + 1}`}
                    destacado={rodadaDestaque === 'semi'}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* ── Final + 3o Lugar ── */}
          <div className="flex flex-col flex-shrink-0 justify-around gap-4">
            <div className={`
              text-center mb-3 py-1.5 px-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors
              ${rodadaDestaque === 'final'
                ? 'bg-copa-yellow/20 text-copa-yellow border border-copa-yellow/30'
                : 'text-gray-600'
              }
            `}>
              Final
            </div>
            <div className="flex flex-col gap-6 flex-1 justify-around">
              {/* Final */}
              <div className="flex items-center justify-center">
                <JogoKO
                  selecaoA={final?.selecaoA ?? null}
                  selecaoB={final?.selecaoB ?? null}
                  palpite={palpitesKO?.final ?? null}
                  onChange={(campo, valor) => onPalpiteKO('final', 0, campo, valor)}
                  label="FINAL"
                  destacado={rodadaDestaque === 'final'}
                />
              </div>
              {/* 3o Lugar */}
              <div className="flex items-center justify-center">
                <JogoKO
                  selecaoA={terceiro?.selecaoA ?? null}
                  selecaoB={terceiro?.selecaoB ?? null}
                  palpite={palpitesKO?.terceiro ?? null}
                  onChange={(campo, valor) => onPalpiteKO('terceiro', 0, campo, valor)}
                  label="3° Lugar"
                  destacado={false}
                />
              </div>
            </div>
          </div>

          {/* ── Campeão ── */}
          <Campeao selecao={campeao} />

          {/* ── Divisor Visual ── */}
          <div className="w-px bg-copa-border/40 self-stretch mx-1" />

          {/* ── Oitavas (lado direito 8-15) ── */}
          <div className="flex flex-col flex-shrink-0">
            <div className={`
              text-center mb-3 py-1.5 px-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors
              ${rodadaDestaque === 'oitavas'
                ? 'bg-copa-yellow/20 text-copa-yellow border border-copa-yellow/30'
                : 'text-gray-600'
              }
            `}>
              Oitavas
            </div>
            <div className="flex flex-col gap-3">
              {oitavaDireita.map((jogo, idx) => {
                const realIdx = idx + 8
                return (
                  <div key={idx} className="flex items-center justify-center">
                    <JogoKO
                      selecaoA={jogo?.selecaoA ?? null}
                      selecaoB={jogo?.selecaoB ?? null}
                      palpite={palpitesKO?.oitavas?.[realIdx] ?? null}
                      onChange={(campo, valor) => onPalpiteKO('oitavas', realIdx, campo, valor)}
                      label={jogo?.label ?? `R${realIdx + 1}`}
                      destacado={rodadaDestaque === 'oitavas'}
                    />
                  </div>
                )
              })}
            </div>
          </div>

          {/* ── Quartas (lado direito Q4-Q7) ── */}
          <div className="flex flex-col flex-shrink-0 justify-around">
            <div className={`
              text-center mb-3 py-1.5 px-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors
              ${rodadaDestaque === 'quartas'
                ? 'bg-copa-yellow/20 text-copa-yellow border border-copa-yellow/30'
                : 'text-gray-600'
              }
            `}>
              Quartas
            </div>
            <div className="flex flex-col gap-6 flex-1 justify-around">
              {quartas.slice(4, 8).map((jogo, idx) => {
                const realIdx = idx + 4
                return (
                  <div key={idx} className="flex items-center justify-center">
                    <JogoKO
                      selecaoA={jogo?.selecaoA ?? null}
                      selecaoB={jogo?.selecaoB ?? null}
                      palpite={palpitesKO?.quartas?.[realIdx] ?? null}
                      onChange={(campo, valor) => onPalpiteKO('quartas', realIdx, campo, valor)}
                      label={`QF${realIdx + 1}`}
                      destacado={rodadaDestaque === 'quartas'}
                    />
                  </div>
                )
              })}
            </div>
          </div>

          {/* ── Semis (S2-S3) ── */}
          <div className="flex flex-col flex-shrink-0 justify-around">
            <div className={`
              text-center mb-3 py-1.5 px-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors
              ${rodadaDestaque === 'semi'
                ? 'bg-copa-yellow/20 text-copa-yellow border border-copa-yellow/30'
                : 'text-gray-600'
              }
            `}>
              Semifinais
            </div>
            <div className="flex flex-col gap-8 flex-1 justify-around">
              {semis.slice(2, 4).map((jogo, idx) => {
                const realIdx = idx + 2
                return (
                  <div key={idx} className="flex items-center justify-center">
                    <JogoKO
                      selecaoA={jogo?.selecaoA ?? null}
                      selecaoB={jogo?.selecaoB ?? null}
                      palpite={palpitesKO?.semi?.[realIdx] ?? null}
                      onChange={(campo, valor) => onPalpiteKO('semi', realIdx, campo, valor)}
                      label={`SF${realIdx + 1}`}
                      destacado={rodadaDestaque === 'semi'}
                    />
                  </div>
                )
              })}
            </div>
          </div>

        </div>
      </div>

      {/* Legenda */}
      <div className="flex flex-wrap gap-4 text-[10px] text-gray-600 pt-1 border-t border-copa-border/30">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 bg-copa-green/30 rounded border border-copa-green/40" />
          Vencedor
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 bg-copa-blue/30 rounded border border-copa-blue/40" />
          Pênaltis ativos
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 bg-copa-yellow/20 rounded border border-copa-yellow/30" />
          Rodada em destaque
        </span>
        <span className="text-gray-700 ml-auto">
          Role horizontalmente para ver todas as rodadas
        </span>
      </div>
    </div>
  )
}
