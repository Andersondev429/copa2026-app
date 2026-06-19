import { useEffect, useState } from 'react'
import FlagIcon from '../FlagIcon'

const POTE_CORES = {
  1: 'border-copa-gold text-copa-gold',
  2: 'border-blue-700 text-blue-400',
  3: 'border-gray-600 text-gray-400',
  4: 'border-gray-700 text-gray-500',
}

export default function PotesSection({ selecoes = [] }) {
  const potes = [1, 2, 3, 4]
  const porPote = (n) => selecoes.filter(s => s.pote === n)

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {potes.map(pote => (
        <div key={pote} className={`bg-copa-card border rounded-xl p-4 ${POTE_CORES[pote]?.split(' ')[0]}`}>
          <h3 className={`font-display text-xl tracking-widest mb-4 ${POTE_CORES[pote]?.split(' ')[1] || 'text-gray-400'}`}>
            POTE {pote}
          </h3>
          <ul className="space-y-2">
            {porPote(pote).map(s => (
              <li key={s.id} className="flex items-center gap-2 text-sm">
                <FlagIcon codigoIso={s.codigo_iso} size={22} />
                <span className="text-gray-300 truncate">{s.nome_pt}</span>
                {s.eh_cabeca_chave ? (
                  <span className="ml-auto text-[9px] text-copa-gold border border-copa-gold/40 rounded px-1">★</span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}
