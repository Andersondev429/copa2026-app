// Cores de borda por posição
const BORDA_POSICAO = {
  GK: 'border-yellow-400',
  DEF: 'border-blue-400',
  MID: 'border-green-400',
  FWD: 'border-red-400',
}

export default function JogadorSlot({ slot, jogador, onSlotClick, onDrop, slotIndex }) {
  // --- Handlers de drag & drop ---
  function handleDragOver(e) {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  function handleDrop(e) {
    e.preventDefault()
    const jogadorId = parseInt(e.dataTransfer.getData('jogadorId'), 10)
    if (!isNaN(jogadorId)) {
      onDrop(slotIndex, jogadorId)
    }
  }

  function handleDragStart(e) {
    if (jogador) {
      e.dataTransfer.setData('jogadorId', String(jogador.id))
      e.dataTransfer.effectAllowed = 'move'
    }
  }

  // --- Slot vazio ---
  if (!jogador) {
    return (
      <div
        className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer group"
        style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
        onClick={() => onSlotClick(slotIndex)}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <div className="w-10 h-10 rounded-full border-2 border-dashed border-white/40 flex items-center justify-center animate-pulse group-hover:border-copa-yellow group-hover:bg-white/5 transition-colors">
          <span className="text-white/40 text-[9px] font-bold group-hover:text-copa-yellow transition-colors">
            {slot.label}
          </span>
        </div>
        <span className="mt-1 text-white/30 text-[9px] font-semibold group-hover:text-copa-yellow transition-colors leading-none">
          {slot.label}
        </span>
      </div>
    )
  }

  // --- Slot preenchido ---
  const bordaCor = BORDA_POSICAO[jogador.posicao] || 'border-white/50'

  return (
    <div
      className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-grab active:cursor-grabbing group"
      style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
      draggable
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onClick={() => onSlotClick(slotIndex)}
      title={`${jogador.nome} — clique para remover`}
    >
      {/* Circulo do jogador */}
      <div
        className={`w-10 h-10 rounded-full border-2 ${bordaCor} bg-copa-dark flex flex-col items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}
      >
        <span className="text-white text-[9px] leading-none">🇧🇷</span>
        <span className="text-white font-mono text-[10px] font-bold leading-none">
          {jogador.numero ?? '?'}
        </span>
      </div>
      {/* Nome abaixo */}
      <span className="mt-1 text-white text-[9px] font-semibold leading-none text-center max-w-[52px] truncate drop-shadow-md">
        {jogador.nome_curto || jogador.nome}
      </span>
    </div>
  )
}
