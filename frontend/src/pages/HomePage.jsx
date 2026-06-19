import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Countdown from '../components/countdown/Countdown'
import ProximosJogos from '../components/jogos/ProximosJogos'
import UltimosResultados from '../components/jogos/UltimosResultados'

const STATS = [
  { valor: 48,  sufixo: '',  label: 'Seleções' },
  { valor: 104, sufixo: '',  label: 'Jogos' },
  { valor: 16,  sufixo: '',  label: 'Cidades-Sede' },
  { valor: 3,   sufixo: '',  label: 'Países-Sede' },
]

const LINKS_RAPIDOS = [
  { to: '/tabela',   emoji: '📅', label: 'Tabela de Jogos',  desc: 'Todos os 104 jogos' },
  { to: '/grupos',   emoji: '🏆', label: 'Grupos A–L',       desc: 'Classificação em tempo real' },
  { to: '/elencos',  emoji: '🌍', label: 'Elencos',          desc: '48 seleções' },
  { to: '/escalacao',emoji: '🇧🇷', label: 'Escalação Brasil', desc: 'Monte sua escalação' },
  { to: '/bolao',    emoji: '🎯', label: 'Bolão',            desc: 'Simule e palpite' },
]

function StatCard({ valor, sufixo, label }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          let start = 0
          const step = Math.ceil(valor / 40)
          const id = setInterval(() => {
            start = Math.min(start + step, valor)
            setCount(start)
            if (start >= valor) clearInterval(id)
          }, 30)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [valor])

  return (
    <div ref={ref} className="bg-copa-card border border-copa-border rounded-xl p-6 text-center hover:border-copa-gold/40 transition-colors">
      <p className="font-display text-5xl md:text-6xl text-copa-yellow tracking-wider">
        {count}{sufixo}
      </p>
      <p className="text-gray-400 mt-2 text-sm uppercase tracking-widest">{label}</p>
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden">
        {/* Fundo com gradiente */}
        <div className="absolute inset-0 bg-gradient-to-br from-copa-dark via-[#0d1a0d] to-copa-dark" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(0,156,59,0.15),rgba(255,255,255,0))]" />
        {/* Grid decorativo */}
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }}
        />

        <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-32 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-copa-border rounded-full px-4 py-1.5 mb-6 text-xs text-gray-400 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 bg-copa-green rounded-full animate-pulse" />
            FIFA World Cup 2026
          </div>

          {/* Título */}
          <h1 className="font-display text-7xl sm:text-9xl md:text-[10rem] lg:text-[12rem] text-copa-yellow leading-none tracking-widest drop-shadow-2xl">
            COPA
            <br />
            2026
          </h1>

          {/* Subtítulo */}
          <p className="text-gray-300 text-lg md:text-2xl mt-4 mb-2 font-light">
            EUA · Canadá · México
          </p>
          <p className="text-gray-500 text-sm md:text-base mb-10">
            48 seleções · 104 jogos · 1 campeão
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/tabela"
              className="bg-copa-green text-white font-bold py-3 px-8 rounded-lg hover:bg-green-700 transition-colors text-sm uppercase tracking-wider"
            >
              Ver Tabela de Jogos
            </Link>
            <Link
              to="/bolao"
              className="border border-copa-gold text-copa-gold font-bold py-3 px-8 rounded-lg hover:bg-copa-gold/10 transition-colors text-sm uppercase tracking-wider"
            >
              Meu Bolão
            </Link>
          </div>
        </div>
      </section>

      {/* ── Countdown ── */}
      <section className="border-y border-copa-border bg-copa-card/30 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <Countdown />
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="font-display text-3xl text-gray-400 uppercase tracking-widest mb-8 text-center">
          Números da Copa
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map(s => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>
      </section>

      {/* ── Próximos Jogos ── */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-2xl text-white uppercase tracking-widest">
            Próximos Jogos
          </h2>
          <Link to="/tabela" className="text-copa-green text-sm hover:underline">
            Ver todos →
          </Link>
        </div>
        <ProximosJogos />
      </section>

      {/* ── Últimos Resultados ── */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-2xl text-white uppercase tracking-widest">
            Últimos Resultados
          </h2>
          <Link to="/tabela" className="text-copa-green text-sm hover:underline">
            Ver tabela →
          </Link>
        </div>
        <UltimosResultados />
      </section>

      {/* ── Acesso Rápido ── */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <h2 className="font-display text-2xl text-gray-400 uppercase tracking-widest mb-6 text-center">
          Explorar
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {LINKS_RAPIDOS.map(({ to, emoji, label, desc }) => (
            <Link
              key={to}
              to={to}
              className="bg-copa-card border border-copa-border rounded-xl p-5 text-center hover:border-copa-green/60 hover:bg-copa-card/80 transition-all group"
            >
              <div className="text-4xl mb-3">{emoji}</div>
              <p className="text-white font-semibold text-sm group-hover:text-copa-green transition-colors">
                {label}
              </p>
              <p className="text-gray-600 text-xs mt-1">{desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Footer info Copa ── */}
      <section className="border-t border-copa-border bg-copa-card/20 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-600">
            <div>
              <p className="text-gray-400 font-semibold mb-1">Abertura</p>
              <p>11 jun 2026 · Estádio Azteca</p>
              <p>Cidade do México, México</p>
            </div>
            <div>
              <p className="text-gray-400 font-semibold mb-1">Final</p>
              <p>19 jul 2026 · MetLife Stadium</p>
              <p>Nova York, EUA</p>
            </div>
            <div>
              <p className="text-gray-400 font-semibold mb-1">Formato</p>
              <p>48 seleções · 12 grupos</p>
              <p>Top 2 + 8 melhores 3ºs → mata-mata</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
