import { useJogos } from '../../hooks/useJogos'
import JogoCard from './JogoCard'

function Skeleton() {
  return (
    <div className="min-w-[180px] max-w-[180px] h-36 bg-copa-card border border-copa-border rounded-xl animate-pulse flex-shrink-0" />
  )
}

export default function ProximosJogos() {
  const { jogos, loading, error } = useJogos({ status: 'agendado', limit: 6 })

  if (error) return <p className="text-red-400 text-sm">Erro ao carregar jogos.</p>

  return (
    <div className="overflow-x-auto -mx-4 px-4" style={{scrollbarWidth:'none'}}>
      <div className="flex gap-3 pb-2" style={{minWidth:'max-content'}}>
        {loading
          ? Array.from({length: 4}).map((_, i) => <Skeleton key={i} />)
          : jogos.length === 0
            ? <p className="text-gray-500 text-sm">Nenhum jogo agendado no momento.</p>
            : jogos.map(jogo => (
                <div key={jogo.id} className="min-w-[180px] max-w-[180px] flex-shrink-0">
                  <JogoCard jogo={jogo} compact />
                </div>
              ))
        }
      </div>
    </div>
  )
}
