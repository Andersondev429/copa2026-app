import { useState } from 'react'

const TABS = ['Todos', 'GK', 'DEF', 'MID', 'FWD']

const POS = {
  GK:  { label: 'GOL', cor: 'bg-yellow-900 text-yellow-400' },
  DEF: { label: 'DEF', cor: 'bg-blue-900  text-blue-400'   },
  MID: { label: 'MEI', cor: 'bg-green-900 text-green-400'  },
  FWD: { label: 'ATA', cor: 'bg-red-900   text-red-400'    },
}

export default function ListaConvocados({ jogadores, titularIds, onJogadorClick }) {
  const [tabAtiva, setTabAtiva] = useState('Todos')

  const filtrados =
    tabAtiva === 'Todos'
      ? jogadores
      : jogadores.filter((j) => j.posicao === tabAtiva)

  function handleDragStart(e, jogador) {
    e.dataTransfer.setData('jogadorId', String(jogador.id))
    e.dataTransfer.effectAllowed = 'move'
  }

  return (
    <div className="bg-copa-card border border-copa-border rounded-xl flex flex-col h-full overflow-hidden">
      {/* Cabecalho */}
      <div className="p-3 border-b border-copa-border">
        <h3 className="text-white font-bold text-sm mb-2">Convocados</h3>
        {/* Tabs */}
        <div className="flex gap-1 flex-wrap">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setTabAtiva(tab)}
              className={`px-2 py-0.5 rounded text-xs font-bold transition-colors ${
                tabAtiva === tab
                  ? 'bg-copa-green text-white'
                  : 'bg-copa-dark text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {tab === 'Todos' ? 'Todos' : (POS[tab]?.label ?? tab)}
            </button>
          ))}
        </div>
      </div>

      {/* Lista */}
      <div className="overflow-y-auto flex-1 p-2 space-y-1">
        {filtrados.length === 0 && (
          <p className="text-gray-500 text-xs text-center py-4">Nenhum jogador</p>
        )}
        {filtrados.map((jogador) => {
          const isTitular = titularIds.has(jogador.id)
          const pos = POS[jogador.posicao]

          return (
            <div
              key={jogador.id}
              draggable
              onDragStart={(e) => handleDragStart(e, jogador)}
              onClick={() => onJogadorClick(jogador)}
              className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors select-none ${
                isTitular
                  ? 'bg-copa-green/20 border border-copa-green/40'
                  : 'bg-copa-dark border border-transparent hover:border-copa-border hover:bg-white/5'
              }`}
            >
              {/* Numero */}
              <span className="text-white font-mono text-xs w-5 text-center shrink-0">
                {jogador.numero ?? '-'}
              </span>

              {/* Nome e clube */}
              <div className="flex-1 min-w-0">
                <p
                  className={`text-xs font-semibold leading-none truncate ${
                    isTitular ? 'text-copa-green' : 'text-white'
                  }`}
                >
                  {jogador.nome_curto || jogador.nome}
                </p>
                {jogador.clube && (
                  <p className="text-gray-500 text-[10px] leading-none mt-0.5 truncate">
                    {jogador.clube}
                  </p>
                )}
              </div>

              {/* Badge posicao */}
              {pos && (
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 ${pos.cor}`}>
                  {pos.label}
                </span>
              )}

              {/* Indicador titular */}
              {isTitular && (
                <span className="text-copa-green text-xs shrink-0" title="Titular">
                  ✓
                </span>
              )}
            </div>
          )
        })}
      </div>

      {/* Rodape contador */}
      <div className="p-2 border-t border-copa-border text-center">
        <span className="text-gray-500 text-[10px]">
          {titularIds.size}/11 titulares selecionados
        </span>
      </div>
    </div>
  )
}
