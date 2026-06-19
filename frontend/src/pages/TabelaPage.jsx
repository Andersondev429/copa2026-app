import { useState, useCallback } from 'react'
import { useJogos } from '../hooks/useJogos'
import FiltrosJogos from '../components/jogos/FiltrosJogos'
import JogoCard from '../components/jogos/JogoCard'
import JogoDetalheModal from '../components/jogos/JogoDetalheModal'
import { toDataBrasilia } from '../utils/formatDate'

function agruparPorData(jogos) {
  const mapa = new Map()
  for (const jogo of jogos) {
    const utc = jogo.data_hora_utc.endsWith('Z') ? jogo.data_hora_utc : jogo.data_hora_utc + 'Z'
    const date = new Date(utc)
    const chave = date.toLocaleDateString('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      year: 'numeric', month: '2-digit', day: '2-digit',
    })
    if (!mapa.has(chave)) {
      mapa.set(chave, { chave, label: toDataBrasilia(jogo.data_hora_utc), jogos: [] })
    }
    mapa.get(chave).jogos.push(jogo)
  }
  return Array.from(mapa.values())
}

function SkeletonGrid() {
  return (
    <div className="space-y-10">
      {[1, 2, 3].map(i => (
        <div key={i}>
          <div className="h-4 w-52 bg-copa-card rounded animate-pulse mb-4" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {Array.from({ length: 6 }).map((_, j) => (
              <div key={j} className="h-32 bg-copa-card border border-copa-border rounded-xl animate-pulse" />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

const FILTROS_INICIAL = { fase: '', grupo: '', status: '' }

export default function TabelaPage() {
  const [filtros, setFiltros] = useState(FILTROS_INICIAL)
  const [jogoSelecionadoId, setJogoSelecionadoId] = useState(null)

  const { jogos, loading, error } = useJogos(filtros)
  const grupos = agruparPorData(jogos)

  const fecharModal = useCallback(() => setJogoSelecionadoId(null), [])

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      {/* Cabecalho */}
      <div className="mb-6">
        <h1 className="font-display text-5xl text-copa-yellow tracking-widest">
          TABELA DE JOGOS
        </h1>
        <p className="text-gray-500 text-sm mt-1">Copa do Mundo FIFA 2026 — todos os 104 jogos</p>
      </div>

      {/* Filtros */}
      <div className="mb-8 sticky top-16 z-10">
        <FiltrosJogos
          filtros={filtros}
          onChange={setFiltros}
          totalJogos={jogos.length}
        />
      </div>

      {/* Erro */}
      {error && (
        <div className="bg-red-900/30 border border-red-800 rounded-xl p-4 mb-6">
          <p className="text-red-400 text-sm">Erro ao carregar jogos: {error}</p>
        </div>
      )}

      {/* Loading */}
      {loading && <SkeletonGrid />}

      {/* Estado vazio */}
      {!loading && !error && jogos.length === 0 && (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">🔍</p>
          <p className="text-gray-400 font-semibold">Nenhum jogo encontrado</p>
          <p className="text-gray-600 text-sm mt-1">Tente ajustar os filtros acima.</p>
          <button
            onClick={() => setFiltros(FILTROS_INICIAL)}
            className="mt-4 text-copa-green text-sm hover:underline"
          >
            Limpar filtros
          </button>
        </div>
      )}

      {/* Lista agrupada por data */}
      {!loading && grupos.length > 0 && (
        <div className="space-y-10">
          {grupos.map(({ chave, label, jogos: jogosDoGrupo }) => (
            <section key={chave}>
              <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-3">
                <span className="capitalize">{label}</span>
                <span className="flex-1 h-px bg-copa-border" />
                <span className="text-gray-600 font-normal">{jogosDoGrupo.length} jogo{jogosDoGrupo.length !== 1 ? 's' : ''}</span>
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {jogosDoGrupo.map(jogo => (
                  <button
                    key={jogo.id}
                    onClick={() => setJogoSelecionadoId(jogo.id)}
                    className="text-left focus:outline-none focus:ring-2 focus:ring-copa-green rounded-xl"
                  >
                    <JogoCard jogo={jogo} />
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Modal de detalhe */}
      <JogoDetalheModal
        jogoId={jogoSelecionadoId}
        onClose={fecharModal}
      />
    </div>
  )
}
