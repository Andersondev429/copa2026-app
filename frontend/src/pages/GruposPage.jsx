import { useState } from 'react'
import { useGrupos, useGrupo, useTodasSelecoes } from '../hooks/useGrupos'
import TabelaGrupo from '../components/grupos/TabelaGrupo'
import PotesSection from '../components/grupos/PotesSection'

const LETRAS = ['A','B','C','D','E','F','G','H','I','J','K','L']

// Skeleton para o grid de grupos
function SkeletonGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="bg-copa-card border border-copa-border rounded-xl h-52 animate-pulse" />
      ))}
    </div>
  )
}

// View de um grupo específico — busca dados detalhados e mostra tabela + jogos
function GrupoDetalhe({ letra }) {
  const { grupo, loading, error } = useGrupo(letra)

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="bg-copa-card border border-copa-border rounded-xl h-64 animate-pulse" />
        <div className="bg-copa-card border border-copa-border rounded-xl h-48 animate-pulse" />
      </div>
    )
  }
  if (error) return <p className="text-red-400 text-sm">Erro ao carregar grupo {letra}.</p>
  if (!grupo) return null

  return (
    <div className="max-w-2xl mx-auto">
      <TabelaGrupo grupo={grupo} mostrarJogos compact={false} />
    </div>
  )
}

export default function GruposPage() {
  const [abaAtiva, setAbaAtiva] = useState('TODOS')
  const { grupos, loading, error } = useGrupos()
  const todasSelecoes = useTodasSelecoes(grupos)

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      {/* Cabecalho */}
      <div className="mb-6">
        <h1 className="font-display text-5xl text-copa-yellow tracking-widest">GRUPOS</h1>
        <p className="text-gray-500 text-sm mt-1">Copa do Mundo FIFA 2026 — 12 grupos, 48 selecoes</p>
      </div>

      {/* Abas de navegacao — scroll horizontal em mobile */}
      <div className="overflow-x-auto -mx-4 px-4 mb-8" style={{ scrollbarWidth: 'none' }}>
        <div className="flex gap-1.5" style={{ minWidth: 'max-content' }}>
          {/* Aba "Todos" */}
          <button
            onClick={() => setAbaAtiva('TODOS')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
              abaAtiva === 'TODOS'
                ? 'bg-copa-green text-white'
                : 'bg-copa-card border border-copa-border text-gray-400 hover:text-white hover:border-gray-500'
            }`}
          >
            Visao Geral
          </button>

          {/* Abas por letra */}
          {LETRAS.map(letra => (
            <button
              key={letra}
              onClick={() => setAbaAtiva(letra)}
              className={`w-10 h-9 rounded-lg text-sm font-bold transition-colors ${
                abaAtiva === letra
                  ? 'bg-copa-yellow text-copa-dark'
                  : 'bg-copa-card border border-copa-border text-gray-400 hover:text-white hover:border-gray-500'
              }`}
            >
              {letra}
            </button>
          ))}
        </div>
      </div>

      {/* Conteudo principal */}
      {error && (
        <div className="bg-red-900/30 border border-red-800 rounded-xl p-4 mb-6">
          <p className="text-red-400 text-sm">Erro ao carregar grupos: {error}</p>
        </div>
      )}

      {/* Visao Geral — grid de 12 grupos */}
      {abaAtiva === 'TODOS' && (
        <>
          {loading ? (
            <SkeletonGrid />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {grupos.map(g => (
                <button
                  key={g.grupo}
                  onClick={() => setAbaAtiva(g.grupo)}
                  className="text-left focus:outline-none focus:ring-2 focus:ring-copa-green rounded-xl"
                >
                  <TabelaGrupo grupo={g} compact mostrarJogos={false} />
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {/* Grupo especifico */}
      {abaAtiva !== 'TODOS' && (
        <GrupoDetalhe letra={abaAtiva} />
      )}

      {/* Secao de Potes — sempre visivel na visao geral */}
      {abaAtiva === 'TODOS' && !loading && todasSelecoes.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-3xl text-gray-400 tracking-widest mb-6 text-center uppercase">
            Potes do Sorteio
          </h2>
          <PotesSection selecoes={todasSelecoes} />

          {/* Legenda de potes */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-xs text-gray-600">
            <div>
              <p className="text-copa-gold font-semibold">Pote 1</p>
              <p>Cabecas de chave — 12 selecoes com melhor ranking</p>
            </div>
            <div>
              <p className="text-blue-400 font-semibold">Pote 2</p>
              <p>Melhores selecoes nao-cabecas de chave</p>
            </div>
            <div>
              <p className="text-gray-400 font-semibold">Pote 3</p>
              <p>Selecoes de ranking intermediario</p>
            </div>
            <div>
              <p className="text-gray-500 font-semibold">Pote 4</p>
              <p>Selecoes qualificadas via repescagem</p>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
