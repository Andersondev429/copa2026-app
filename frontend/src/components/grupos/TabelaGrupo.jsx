import { toHoraSomenteBrasilia } from '../../utils/formatDate'

// Cor de fundo da linha por posição (com base no status real do grupo)
function corLinha(pos, totalJogosEncerrados) {
  if (totalJogosEncerrados === 0) return '' // sem jogos -> sem cor
  if (pos <= 2) return 'bg-green-950/40'
  if (pos === 3) return 'bg-yellow-950/30'
  return ''
}

// Indicador lateral de classificação
function indicador(pos, totalJogosEncerrados) {
  if (totalJogosEncerrados === 0) return 'bg-gray-700'
  if (pos <= 2) return 'bg-green-500'
  if (pos === 3) return 'bg-yellow-500'
  return 'bg-gray-700'
}

function MiniJogoCard({ jogo }) {
  const temPlacar = jogo.gols_a !== null && jogo.gols_b !== null
  return (
    <div className="flex items-center justify-between bg-[#1a1a1a] rounded-lg px-3 py-2 text-xs gap-2">
      <div className="flex items-center gap-1.5 flex-1 min-w-0">
        <span className="text-base leading-none flex-shrink-0">{jogo.selecao_a_bandeira || '?'}</span>
        <span className="text-gray-300 truncate">{jogo.selecao_a_nome}</span>
      </div>
      <div className="flex-shrink-0 text-center px-2">
        {temPlacar ? (
          <span className="font-mono font-bold text-white tabular-nums">
            {jogo.gols_a} - {jogo.gols_b}
          </span>
        ) : (
          <span className="font-mono text-copa-yellow">
            {toHoraSomenteBrasilia(jogo.data_hora_utc)}
          </span>
        )}
      </div>
      <div className="flex items-center gap-1.5 flex-1 min-w-0 justify-end">
        <span className="text-gray-300 truncate text-right">{jogo.selecao_b_nome}</span>
        <span className="text-base leading-none flex-shrink-0">{jogo.selecao_b_bandeira || '?'}</span>
      </div>
    </div>
  )
}

export default function TabelaGrupo({ grupo, mostrarJogos = false, compact = false }) {
  if (!grupo) return null

  const { classificacao = [], jogos = [] } = grupo
  const cabecaDeChave = grupo.selecoes?.find(s => s.eh_cabeca_chave)
  const jogosEncerrados = jogos.filter(j => j.status === 'encerrado').length

  // Agrupa jogos por rodada
  const porRodada = jogos.reduce((acc, j) => {
    const r = j.rodada || 1
    if (!acc[r]) acc[r] = []
    acc[r].push(j)
    return acc
  }, {})

  return (
    <div className="bg-copa-card border border-copa-border rounded-xl overflow-hidden">
      {/* Header do grupo */}
      <div className="px-4 py-3 border-b border-copa-border flex items-center justify-between bg-[#1a1a1a]">
        <div className="flex items-center gap-2">
          {cabecaDeChave && (
            <span className="text-2xl leading-none">{cabecaDeChave.bandeira_emoji}</span>
          )}
          <h3 className="font-display text-xl text-copa-yellow tracking-widest">
            GRUPO {grupo.grupo}
          </h3>
        </div>
        {cabecaDeChave && (
          <span className="text-[10px] text-gray-500 truncate max-w-[120px]">
            {cabecaDeChave.nome_pt}
          </span>
        )}
      </div>

      {/* Tabela de classificação */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-gray-600 border-b border-copa-border/50">
              <th className="pl-4 pr-2 py-2 text-left w-6">#</th>
              <th className="px-2 py-2 text-left">Seleção</th>
              <th className="px-2 py-2 text-center w-8">J</th>
              {!compact && <>
                <th className="px-2 py-2 text-center w-8">V</th>
                <th className="px-2 py-2 text-center w-8">E</th>
                <th className="px-2 py-2 text-center w-8">D</th>
                <th className="px-2 py-2 text-center w-8">GP</th>
                <th className="px-2 py-2 text-center w-8">GC</th>
              </>}
              <th className="px-2 py-2 text-center w-10">SG</th>
              <th className="pr-4 pl-2 py-2 text-center w-10 font-bold text-gray-400">Pts</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-copa-border/20">
            {classificacao.map((s) => (
              <tr
                key={s.selecao_id}
                className={`transition-colors ${corLinha(s.posicao, jogosEncerrados)}`}
              >
                {/* Indicador + posição */}
                <td className="pl-0 pr-2 py-2.5">
                  <div className="flex items-center">
                    <span className={`w-1 h-8 rounded-r mr-2 ${indicador(s.posicao, jogosEncerrados)}`} />
                    <span className="text-gray-500">{s.posicao}</span>
                  </div>
                </td>

                {/* Seleção */}
                <td className="px-2 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-base leading-none">{s.bandeira_emoji}</span>
                    <span className={`truncate ${s.posicao <= 2 && jogosEncerrados > 0 ? 'text-green-300' : 'text-gray-200'}`}>
                      {s.nome_pt}
                    </span>
                    {/* Badge cabeça de chave */}
                    {grupo.selecoes?.find(sel => sel.id === s.selecao_id)?.eh_cabeca_chave ? (
                      <span className="flex-shrink-0 text-[9px] text-copa-gold border border-copa-gold/30 rounded px-1 py-0.5 leading-none">
                        C1
                      </span>
                    ) : null}
                  </div>
                </td>

                <td className="px-2 py-2.5 text-center text-gray-400">{s.j}</td>
                {!compact && <>
                  <td className="px-2 py-2.5 text-center text-gray-400">{s.v}</td>
                  <td className="px-2 py-2.5 text-center text-gray-400">{s.e}</td>
                  <td className="px-2 py-2.5 text-center text-gray-400">{s.d}</td>
                  <td className="px-2 py-2.5 text-center text-gray-400">{s.gp}</td>
                  <td className="px-2 py-2.5 text-center text-gray-400">{s.gc}</td>
                </>}
                <td className="px-2 py-2.5 text-center text-gray-400">
                  {s.sg > 0 ? '+' : ''}{s.sg}
                </td>
                <td className="pr-4 pl-2 py-2.5 text-center font-bold text-white">{s.pts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Legenda */}
      {jogosEncerrados > 0 && (
        <div className="flex gap-4 px-4 py-2 border-t border-copa-border/30 bg-[#111]">
          <span className="flex items-center gap-1.5 text-[10px] text-gray-600">
            <span className="w-2 h-2 bg-green-500 rounded-sm" /> Classificado
          </span>
          <span className="flex items-center gap-1.5 text-[10px] text-gray-600">
            <span className="w-2 h-2 bg-yellow-500 rounded-sm" /> Disputa 3° melhor
          </span>
        </div>
      )}

      {/* Jogos por rodada */}
      {mostrarJogos && Object.keys(porRodada).length > 0 && (
        <div className="border-t border-copa-border px-4 py-4 space-y-4">
          {[1, 2, 3].map(rodada => (
            porRodada[rodada]?.length > 0 && (
              <div key={rodada}>
                <p className="text-[10px] text-gray-600 uppercase tracking-widest mb-2">
                  Rodada {rodada}
                </p>
                <div className="space-y-1.5">
                  {porRodada[rodada].map(j => (
                    <MiniJogoCard key={j.id} jogo={j} />
                  ))}
                </div>
              </div>
            )
          ))}
        </div>
      )}
    </div>
  )
}
