import { useState, useEffect } from 'react'
import { toHorarioBrasilia, toDataBrasilia, toHoraSomenteBrasilia } from '../../utils/formatDate'

const STATUS_LABEL = {
  agendado:     'Agendado',
  em_andamento: 'Ao Vivo',
  encerrado:    'Encerrado',
}
const STATUS_COLOR = {
  agendado:     'text-gray-400 bg-gray-800',
  em_andamento: 'text-green-400 bg-green-900/60 animate-pulse',
  encerrado:    'text-gray-500 bg-gray-900',
}
const FASE_LABEL = {
  grupo:    'Grupo',
  oitavas:  'Oitavas de Final',
  quartas:  'Quartas de Final',
  semi:     'Semifinal',
  terceiro: '3 Lugar',
  final:    'Final',
}

function MiniTabela({ grupo }) {
  const [classificacao, setClassificacao] = useState([])

  useEffect(() => {
    if (!grupo) return
    fetch('/api/grupos/' + grupo)
      .then(r => r.json())
      .then(d => setClassificacao(d.classificacao || []))
      .catch(() => {})
  }, [grupo])

  if (!classificacao.length) return null

  return (
    <div className="mt-4 pt-4 border-t border-copa-border/50">
      <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-3">
        Classificacao -- Grupo {grupo}
      </p>
      <table className="w-full text-xs">
        <thead>
          <tr className="text-gray-600">
            <th className="text-left pb-1.5 w-5">#</th>
            <th className="text-left pb-1.5">Selecao</th>
            <th className="text-center pb-1.5 w-8">J</th>
            <th className="text-center pb-1.5 w-8">SG</th>
            <th className="text-center pb-1.5 w-10 font-bold text-gray-400">Pts</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-copa-border/20">
          {classificacao.map((s) => (
            <tr
              key={s.selecao_id}
              className={
                s.posicao <= 2
                  ? 'text-green-400'
                  : s.posicao === 3
                  ? 'text-yellow-500/80'
                  : 'text-gray-500'
              }
            >
              <td className="py-1.5">{s.posicao}</td>
              <td className="py-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="text-base leading-none">{s.bandeira_emoji}</span>
                  <span className="truncate max-w-[120px]">{s.nome_pt}</span>
                </div>
              </td>
              <td className="text-center py-1.5">{s.j}</td>
              <td className="text-center py-1.5">
                {s.sg > 0 ? '+' : ''}{s.sg}
              </td>
              <td className="text-center py-1.5 font-bold">{s.pts}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex gap-4 mt-2 text-[10px] text-gray-600">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 bg-green-700 rounded-sm inline-block" />
          Classificado
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 bg-yellow-700 rounded-sm inline-block" />
          Disputa 3 lugar
        </span>
      </div>
    </div>
  )
}

export default function JogoDetalheModal({ jogoId, onClose }) {
  const [jogo, setJogo] = useState(null)
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState(null)

  useEffect(() => {
    if (!jogoId) { setJogo(null); return }
    setLoading(true)
    setErro(null)
    fetch('/api/jogos/' + jogoId)
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json() })
      .then(d => { setJogo(d); setLoading(false) })
      .catch(e => { setErro(e.message); setLoading(false) })
  }, [jogoId])

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  if (!jogoId) return null

  const temPlacar = jogo && jogo.gols_a !== null && jogo.gols_b !== null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-copa-card border border-copa-border rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-copa-border">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm text-gray-400">
              {jogo ? (FASE_LABEL[jogo.fase] || jogo.fase) : '--'}
              {jogo?.grupo ? ` - Grupo ${jogo.grupo}` : ''}
            </span>
            {jogo && (
              <span className={`text-[10px] px-2 py-0.5 rounded-full ${STATUS_COLOR[jogo.status] || STATUS_COLOR.agendado}`}>
                {STATUS_LABEL[jogo.status] || jogo.status}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-white transition-colors text-xl leading-none flex-shrink-0 ml-2"
            aria-label="Fechar"
          >
            x
          </button>
        </div>

        {/* Conteudo */}
        <div className="p-5">

          {loading && (
            <div className="flex justify-center py-12">
              <div className="w-8 h-8 border-2 border-copa-green border-t-transparent rounded-full animate-spin" />
            </div>
          )}

          {erro && (
            <p className="text-red-400 text-sm text-center py-8">
              Erro ao carregar jogo.
            </p>
          )}

          {jogo && !loading && (
            <>
              {/* Confronto */}
              <div className="flex items-center justify-center gap-4 py-6">
                <div className="flex flex-col items-center gap-2 flex-1">
                  <span className="text-6xl leading-none">{jogo.selecao_a_bandeira || '?'}</span>
                  <span className="text-sm text-gray-200 text-center font-medium leading-tight">
                    {jogo.selecao_a_nome}
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1 px-2 flex-shrink-0">
                  {temPlacar ? (
                    <>
                      <span className="font-mono text-4xl font-bold text-white tabular-nums">
                        {jogo.gols_a}
                        <span className="text-gray-600 mx-2">-</span>
                        {jogo.gols_b}
                      </span>
                      {jogo.penaltis_a !== null && (
                        <span className="text-xs text-gray-500">
                          (pen. {jogo.penaltis_a}-{jogo.penaltis_b})
                        </span>
                      )}
                    </>
                  ) : (
                    <div className="text-center">
                      <p className="font-mono text-2xl font-bold text-copa-yellow">
                        {toHoraSomenteBrasilia(jogo.data_hora_utc)}
                      </p>
                      <p className="text-[10px] text-gray-600 mt-0.5 uppercase tracking-wider">
                        Horario Brasilia
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-center gap-2 flex-1">
                  <span className="text-6xl leading-none">{jogo.selecao_b_bandeira || '?'}</span>
                  <span className="text-sm text-gray-200 text-center font-medium leading-tight">
                    {jogo.selecao_b_nome}
                  </span>
                </div>
              </div>

              {/* Info grid */}
              <div className="grid grid-cols-2 gap-2 mt-2">
                <div className="bg-[#1c1c1c] rounded-lg p-3">
                  <p className="text-[10px] text-gray-600 uppercase tracking-wider">Data</p>
                  <p className="text-sm text-gray-200 mt-0.5 capitalize">
                    {toDataBrasilia(jogo.data_hora_utc)}
                  </p>
                </div>
                <div className="bg-[#1c1c1c] rounded-lg p-3">
                  <p className="text-[10px] text-gray-600 uppercase tracking-wider">Horario</p>
                  <p className="text-sm text-copa-yellow font-mono mt-0.5">
                    {toHoraSomenteBrasilia(jogo.data_hora_utc)} (Bsb)
                  </p>
                </div>
                {jogo.estadio && (
                  <div className="bg-[#1c1c1c] rounded-lg p-3">
                    <p className="text-[10px] text-gray-600 uppercase tracking-wider">Estadio</p>
                    <p className="text-sm text-gray-200 mt-0.5">{jogo.estadio}</p>
                  </div>
                )}
                {jogo.cidade && (
                  <div className="bg-[#1c1c1c] rounded-lg p-3">
                    <p className="text-[10px] text-gray-600 uppercase tracking-wider">Cidade</p>
                    <p className="text-sm text-gray-200 mt-0.5">
                      {jogo.cidade}{jogo.pais_sede ? `, ${jogo.pais_sede}` : ''}
                    </p>
                  </div>
                )}
                {jogo.rodada && (
                  <div className="bg-[#1c1c1c] rounded-lg p-3">
                    <p className="text-[10px] text-gray-600 uppercase tracking-wider">Rodada</p>
                    <p className="text-sm text-gray-200 mt-0.5">Rodada {jogo.rodada}</p>
                  </div>
                )}
              </div>

              {/* Mini tabela do grupo */}
              {jogo.fase === 'grupo' && jogo.grupo && (
                <MiniTabela grupo={jogo.grupo} />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
