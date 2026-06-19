import { useState, useEffect } from 'react'

const TARGET_ABERTURA = new Date('2026-06-11T20:00:00Z')
const TARGET_FINAL = new Date('2026-07-19T20:00:00Z')

function calcularTempo(target) {
  const diff = target - Date.now()
  if (diff <= 0) return null
  return {
    dias:     Math.floor(diff / 86400000),
    horas:    Math.floor((diff % 86400000) / 3600000),
    minutos:  Math.floor((diff % 3600000) / 60000),
    segundos: Math.floor((diff % 60000) / 1000),
  }
}

function Bloco({ valor, label }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="bg-copa-card border-2 border-copa-border rounded-xl w-16 h-16 md:w-24 md:h-24 flex items-center justify-center shadow-lg shadow-black/50">
        <span className="font-mono text-2xl md:text-4xl font-bold text-copa-yellow tabular-nums">
          {String(valor).padStart(2, '0')}
        </span>
      </div>
      <span className="text-gray-500 text-[10px] md:text-xs uppercase tracking-[0.2em]">{label}</span>
    </div>
  )
}

export default function Countdown() {
  const [tempo, setTempo] = useState(null)
  const [fase, setFase] = useState('init')

  useEffect(() => {
    function tick() {
      const agora = Date.now()
      if (agora < TARGET_ABERTURA.getTime()) {
        setFase('pre')
        setTempo(calcularTempo(TARGET_ABERTURA))
      } else if (agora < TARGET_FINAL.getTime()) {
        setFase('andamento')
        setTempo(calcularTempo(TARGET_FINAL))
      } else {
        setFase('encerrado')
        setTempo(null)
      }
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const renderBlocos = () => tempo && (
    <div className="flex items-end justify-center gap-2 md:gap-4">
      <Bloco valor={tempo.dias}     label="dias"    />
      <span className="text-copa-yellow text-2xl font-bold mb-5 md:mb-8">:</span>
      <Bloco valor={tempo.horas}    label="horas"   />
      <span className="text-copa-yellow text-2xl font-bold mb-5 md:mb-8">:</span>
      <Bloco valor={tempo.minutos}  label="min"     />
      <span className="text-copa-yellow text-2xl font-bold mb-5 md:mb-8">:</span>
      <Bloco valor={tempo.segundos} label="seg"     />
    </div>
  )

  if (fase === 'encerrado') {
    return (
      <div className="text-center">
        <p className="font-display text-5xl text-copa-gold tracking-widest">Copa 2026 Encerrada!</p>
        <p className="text-gray-500 mt-2">Obrigado por acompanhar!</p>
      </div>
    )
  }

  if (fase === 'andamento') {
    return (
      <div className="text-center space-y-6">
        <div className="inline-flex items-center gap-2 bg-green-950 border border-green-800 rounded-full px-5 py-2">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-green-400 font-semibold text-sm">Copa em andamento! ⚽</span>
        </div>
        <p className="text-gray-500 text-xs uppercase tracking-[0.2em]">Final em · 19 jul · MetLife Stadium</p>
        {renderBlocos()}
      </div>
    )
  }

  if (fase === 'pre') {
    return (
      <div className="text-center space-y-4">
        <p className="text-gray-500 text-xs uppercase tracking-[0.2em]">Abertura em · 11 jun · Estádio Azteca</p>
        {renderBlocos()}
      </div>
    )
  }

  return null
}
