const FASES = [
  { value: '',         label: 'Todas as fases' },
  { value: 'grupo',    label: 'Fase de Grupos' },
  { value: 'oitavas',  label: 'Oitavas de Final' },
  { value: 'quartas',  label: 'Quartas de Final' },
  { value: 'semi',     label: 'Semifinais' },
  { value: 'terceiro', label: '3º Lugar' },
  { value: 'final',    label: 'Final' },
]

const GRUPOS = ['A','B','C','D','E','F','G','H','I','J','K','L']

const STATUS_OPTS = [
  { value: '',             label: 'Todos' },
  { value: 'agendado',     label: 'Agendados' },
  { value: 'em_andamento', label: 'Ao Vivo' },
  { value: 'encerrado',    label: 'Encerrados' },
]

export default function FiltrosJogos({ filtros, onChange, totalJogos }) {
  const set = (key, val) => onChange({ ...filtros, [key]: val })
  const limpar = () => onChange({ fase: '', grupo: '', status: '' })
  const temFiltro = filtros.fase || filtros.grupo || filtros.status

  return (
    <div className="bg-copa-card border border-copa-border rounded-xl p-4">
      <div className="flex flex-wrap gap-3 items-end">

        {/* Fase */}
        <div className="flex flex-col gap-1.5 min-w-[160px]">
          <label className="text-[10px] text-gray-500 uppercase tracking-wider">Fase</label>
          <select
            value={filtros.fase}
            onChange={e => {
              const novaFase = e.target.value
              onChange({ ...filtros, fase: novaFase, grupo: novaFase === 'grupo' ? filtros.grupo : '' })
            }}
            className="bg-[#1a1a1a] border border-copa-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-copa-green transition-colors cursor-pointer"
          >
            {FASES.map(f => <option key={f.value} value={f.value}>{f.label}</option>)}
          </select>
        </div>

        {/* Grupo — aparece apenas quando fase=grupo */}
        {filtros.fase === 'grupo' && (
          <div className="flex flex-col gap-1.5 min-w-[120px]">
            <label className="text-[10px] text-gray-500 uppercase tracking-wider">Grupo</label>
            <select
              value={filtros.grupo}
              onChange={e => set('grupo', e.target.value)}
              className="bg-[#1a1a1a] border border-copa-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-copa-green transition-colors cursor-pointer"
            >
              <option value="">Todos</option>
              {GRUPOS.map(g => <option key={g} value={g}>Grupo {g}</option>)}
            </select>
          </div>
        )}

        {/* Status — botoes toggle */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] text-gray-500 uppercase tracking-wider">Status</label>
          <div className="flex gap-1">
            {STATUS_OPTS.map(s => (
              <button
                key={s.value}
                onClick={() => set('status', s.value)}
                className={`px-3 py-2 text-xs rounded-lg border transition-colors ${
                  filtros.status === s.value
                    ? 'bg-copa-green border-copa-green text-white font-semibold'
                    : 'bg-[#1a1a1a] border-copa-border text-gray-400 hover:border-gray-500 hover:text-gray-200'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Limpar + contador */}
        <div className="flex items-end gap-3 ml-auto">
          {temFiltro && (
            <button
              onClick={limpar}
              className="text-xs text-gray-500 hover:text-white transition-colors underline underline-offset-2"
            >
              Limpar
            </button>
          )}
          <span className="text-xs text-gray-600 whitespace-nowrap pb-2">
            {totalJogos} jogo{totalJogos !== 1 ? 's' : ''}
          </span>
        </div>

      </div>
    </div>
  )
}
