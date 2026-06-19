import { useJogos } from '../../hooks/useJogos'
import JogoCard from './JogoCard'

function Skeleton() {
  return (
    <div className="min-w-[180px] max-w-[180px] h-36 bg-copa-card border border-copa-border rounded-xl animate-pulse flex-shrink-0" />
  )
}

export default function UltimosResultados() {
  const { jogos, loading, error } = useJogos({ status: 'encerrado', limit: 5 })

  if (error) return <p className="text-red-400 text-sm">Erro ao carregar resultados.</p>

  if (!loading && jogos.length === 0) {
    return (
      <div className="bg-copa-card border border-copa-border rounded-xl p-6 text-center">
        <p className="text-gray-600 text-sm">Nenhum resultado disponível ainda.</p>
        <p className="text-gray-700 text-xs mt-1">Os resultados aparecerão aqui conforme os jogos forem encerrados.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto -mx-4 px-4" style={{scrollbarWidth:'none'}}>
      <div className="flex gap-3 pb-2" style={{minWidth:'max-content'}}>
        {loading
          ? Array.from({length: 3}).map((_, i) => <Skeleton key={i} />)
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
