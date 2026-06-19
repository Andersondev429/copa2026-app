import JogadorSlot from './JogadorSlot'

// ---------------------------------------------------------------------------
// Definicoes de formacoes: array de slots com label e posicao (x%, y%)
// y=88% = goleiro (parte baixa do campo = nosso gol)
// y=18-22% = atacantes (parte alta = gol adversario)
// ---------------------------------------------------------------------------
export const FORMACOES = {
  '4-3-3': [
    { label: 'GK',  x: 50, y: 88 },
    { label: 'LD',  x: 82, y: 70 }, { label: 'ZD', x: 62, y: 72 },
    { label: 'ZE',  x: 38, y: 72 }, { label: 'LE', x: 18, y: 70 },
    { label: 'MD',  x: 75, y: 50 }, { label: 'MC', x: 50, y: 48 }, { label: 'ME', x: 25, y: 50 },
    { label: 'PD',  x: 82, y: 22 }, { label: 'CA', x: 50, y: 18 }, { label: 'PE', x: 18, y: 22 },
  ],
  '4-4-2': [
    { label: 'GK',   x: 50, y: 88 },
    { label: 'LD',   x: 82, y: 72 }, { label: 'ZD',  x: 62, y: 72 },
    { label: 'ZE',   x: 38, y: 72 }, { label: 'LE',  x: 18, y: 72 },
    { label: 'MD',   x: 82, y: 50 }, { label: 'MCD', x: 60, y: 50 },
    { label: 'MCE',  x: 40, y: 50 }, { label: 'ME',  x: 18, y: 50 },
    { label: 'ATA1', x: 62, y: 22 }, { label: 'ATA2', x: 38, y: 22 },
  ],
  '4-2-3-1': [
    { label: 'GK',   x: 50, y: 88 },
    { label: 'LD',   x: 82, y: 74 }, { label: 'ZD',   x: 62, y: 74 },
    { label: 'ZE',   x: 38, y: 74 }, { label: 'LE',   x: 18, y: 74 },
    { label: 'VOL1', x: 62, y: 58 }, { label: 'VOL2', x: 38, y: 58 },
    { label: 'MEA1', x: 82, y: 38 }, { label: 'MEA2', x: 50, y: 36 }, { label: 'MEA3', x: 18, y: 38 },
    { label: 'CF',   x: 50, y: 18 },
  ],
  '3-5-2': [
    { label: 'GK',   x: 50, y: 88 },
    { label: 'ZD',   x: 75, y: 72 }, { label: 'ZC',  x: 50, y: 74 }, { label: 'ZE', x: 25, y: 72 },
    { label: 'AD',   x: 88, y: 52 }, { label: 'MD',  x: 70, y: 50 },
    { label: 'MC',   x: 50, y: 48 }, { label: 'ME',  x: 30, y: 50 }, { label: 'AE', x: 12, y: 52 },
    { label: 'ATA1', x: 62, y: 22 }, { label: 'ATA2', x: 38, y: 22 },
  ],
  '5-3-2': [
    { label: 'GK',   x: 50, y: 88 },
    { label: 'LD',   x: 88, y: 72 }, { label: 'ZD',   x: 70, y: 74 },
    { label: 'ZC',   x: 50, y: 75 }, { label: 'ZE',   x: 30, y: 74 }, { label: 'LE', x: 12, y: 72 },
    { label: 'MD',   x: 72, y: 50 }, { label: 'MC',   x: 50, y: 48 }, { label: 'ME', x: 28, y: 50 },
    { label: 'ATA1', x: 62, y: 22 }, { label: 'ATA2', x: 38, y: 22 },
  ],
  '4-1-4-1': [
    { label: 'GK',  x: 50, y: 88 },
    { label: 'LD',  x: 82, y: 74 }, { label: 'ZD',  x: 62, y: 74 },
    { label: 'ZE',  x: 38, y: 74 }, { label: 'LE',  x: 18, y: 74 },
    { label: 'VOL', x: 50, y: 60 },
    { label: 'MD',  x: 85, y: 44 }, { label: 'MCD', x: 62, y: 42 },
    { label: 'MCE', x: 38, y: 42 }, { label: 'ME',  x: 15, y: 44 },
    { label: 'CF',  x: 50, y: 18 },
  ],
  '3-4-3': [
    { label: 'GK',  x: 50, y: 88 },
    { label: 'ZD',  x: 72, y: 72 }, { label: 'ZC',  x: 50, y: 74 }, { label: 'ZE', x: 28, y: 72 },
    { label: 'MD',  x: 82, y: 52 }, { label: 'MCD', x: 60, y: 50 },
    { label: 'MCE', x: 40, y: 50 }, { label: 'ME',  x: 18, y: 52 },
    { label: 'PD',  x: 80, y: 22 }, { label: 'CA',  x: 50, y: 18 }, { label: 'PE', x: 20, y: 22 },
  ],
}

// ---------------------------------------------------------------------------
// SVG das linhas do campo
// ---------------------------------------------------------------------------
function LinhasCampo() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 100 150"
      preserveAspectRatio="none"
    >
      {/* Borda externa */}
      <rect x="2" y="2" width="96" height="146" fill="none" stroke="white" strokeWidth="0.6" strokeOpacity="0.35" />

      {/* Linha de meio-campo */}
      <line x1="2" y1="75" x2="98" y2="75" stroke="white" strokeWidth="0.5" strokeOpacity="0.35" />

      {/* Circulo central */}
      <circle cx="50" cy="75" r="14" fill="none" stroke="white" strokeWidth="0.5" strokeOpacity="0.35" />
      <circle cx="50" cy="75" r="0.8" fill="white" fillOpacity="0.4" />

      {/* Area grande — lado do goleiro (baixo, y=122-150) */}
      <rect x="18" y="122" width="64" height="26" fill="none" stroke="white" strokeWidth="0.5" strokeOpacity="0.35" />
      {/* Area pequena — baixo */}
      <rect x="33" y="136" width="34" height="12" fill="none" stroke="white" strokeWidth="0.5" strokeOpacity="0.35" />
      {/* Ponto de penalti — baixo */}
      <circle cx="50" cy="130" r="0.8" fill="white" fillOpacity="0.4" />
      {/* Arco da area — baixo */}
      <path d="M 30 122 A 14 14 0 0 0 70 122" fill="none" stroke="white" strokeWidth="0.5" strokeOpacity="0.25" />

      {/* Area grande — lado adversario (cima, y=0-28) */}
      <rect x="18" y="2" width="64" height="26" fill="none" stroke="white" strokeWidth="0.5" strokeOpacity="0.35" />
      {/* Area pequena — cima */}
      <rect x="33" y="2" width="34" height="12" fill="none" stroke="white" strokeWidth="0.5" strokeOpacity="0.35" />
      {/* Ponto de penalti — cima */}
      <circle cx="50" cy="18" r="0.8" fill="white" fillOpacity="0.4" />
      {/* Arco da area — cima */}
      <path d="M 30 28 A 14 14 0 0 1 70 28" fill="none" stroke="white" strokeWidth="0.5" strokeOpacity="0.25" />

      {/* Goleiras */}
      <rect x="40" y="148" width="20" height="4" fill="none" stroke="white" strokeWidth="0.5" strokeOpacity="0.4" />
      <rect x="40" y="-2" width="20" height="4" fill="none" stroke="white" strokeWidth="0.5" strokeOpacity="0.4" />
    </svg>
  )
}

// ---------------------------------------------------------------------------
// Componente principal
// ---------------------------------------------------------------------------
export default function CampoFutebol({ formacao, titulares, onSlotClick, onDrop }) {
  const slots = FORMACOES[formacao] ?? FORMACOES['4-3-3']

  function handleDragOver(e) {
    e.preventDefault()
  }

  return (
    <div
      className="relative w-full rounded-xl overflow-hidden select-none shadow-2xl"
      style={{ paddingTop: '150%' }}
      onDragOver={handleDragOver}
    >
      {/* Fundo gramado */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'repeating-linear-gradient(0deg, #1a4a1a 0px, #1a4a1a 20px, #1e541e 20px, #1e541e 40px)',
        }}
      />

      {/* Overlay de escurecimento sutil nas bordas */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.4) 100%)',
        }}
      />

      {/* SVG das linhas */}
      <LinhasCampo />

      {/* Label da formacao */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 z-10">
        <span className="bg-black/50 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
          {formacao}
        </span>
      </div>

      {/* Slots de jogadores */}
      {slots.map((slot, index) => (
        <JogadorSlot
          key={index}
          slotIndex={index}
          slot={slot}
          jogador={titulares[index] ?? null}
          onSlotClick={onSlotClick}
          onDrop={onDrop}
        />
      ))}
    </div>
  )
}
