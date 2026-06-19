import { toHoraSomenteBrasilia } from '../../utils/formatDate'

const BADGE = {
  agendado:     'bg-gray-800 text-gray-400',
  em_andamento: 'bg-green-900/70 text-green-400 animate-pulse',
  encerrado:    'bg-gray-900 text-gray-500',
}
const BADGE_LABEL = {
  agendado: 'Agendado',
  em_andamento: '🔴 Ao Vivo',
  encerrado: 'Encerrado',
}

export default function JogoCard({ jogo, compact = false }) {
  const temPlacar = jogo.gols_a !== null && jogo.gols_b !== null

  return (
    <div className="bg-copa-card border border-copa-border rounded-xl p-4 hover:border-gray-600 transition-colors h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] text-gray-600 uppercase tracking-wider font-medium">
          {jogo.fase === 'grupo' ? `Grupo ${jogo.grupo}` : (jogo.fase || '').replace('_', ' ')}
        </span>
        <span className={`text-[10px] px-2 py-0.5 rounded-full ${BADGE[jogo.status] || BADGE.agendado}`}>
          {BADGE_LABEL[jogo.status] || jogo.status}
        </span>
      </div>

      {/* Confronto */}
      <div className="flex items-center justify-between gap-2 flex-1">
        <div className="flex flex-col items-center flex-1 min-w-0 gap-1">
          <span className="text-3xl leading-none">{jogo.selecao_a_bandeira || '🏴'}</span>
          <span className="text-[11px] text-gray-300 text-center leading-tight line-clamp-2">
            {jogo.selecao_a_nome}
          </span>
        </div>

        <div className="flex flex-col items-center px-1 flex-shrink-0">
          {temPlacar ? (
            <span className="font-mono text-xl font-bold text-white tabular-nums whitespace-nowrap">
              {jogo.gols_a} <span className="text-gray-600 mx-0.5">–</span> {jogo.gols_b}
            </span>
          ) : (
            <div className="text-center">
              <div className="font-mono text-base font-semibold text-copa-yellow">
                {toHoraSomenteBrasilia(jogo.data_hora_utc)}
              </div>
              <div className="text-[9px] text-gray-600 uppercase tracking-wider">Brasília</div>
            </div>
          )}
        </div>

        <div className="flex flex-col items-center flex-1 min-w-0 gap-1">
          <span className="text-3xl leading-none">{jogo.selecao_b_bandeira || '🏴'}</span>
          <span className="text-[11px] text-gray-300 text-center leading-tight line-clamp-2">
            {jogo.selecao_b_nome}
          </span>
        </div>
      </div>

      {/* Footer */}
      {!compact && jogo.estadio && (
        <div className="mt-3 pt-2 border-t border-copa-border/40 text-[10px] text-gray-600 text-center truncate">
          {jogo.estadio} · {jogo.cidade}
        </div>
      )}
    </div>
  )
}
