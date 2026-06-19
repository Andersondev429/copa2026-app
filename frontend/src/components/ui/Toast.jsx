import { useState, useEffect, useRef } from 'react'
import { useToast } from '../../context/ToastContext'

const DURATION = 3500
const TICK = 50

const typeConfig = {
  success: {
    border: 'border-l-green-500',
    bar: 'bg-green-500',
    iconBg: 'bg-green-500/20 text-green-400',
    icon: '✓',
  },
  error: {
    border: 'border-l-red-500',
    bar: 'bg-red-500',
    iconBg: 'bg-red-500/20 text-red-400',
    icon: '✗',
  },
  info: {
    border: 'border-l-blue-400',
    bar: 'bg-blue-400',
    iconBg: 'bg-blue-400/20 text-blue-300',
    icon: 'ℹ',
  },
}

function ToastItem({ toast, onRemove }) {
  const [progress, setProgress] = useState(100)
  const [visible, setVisible] = useState(false)
  const intervalRef = useRef(null)
  const config = typeConfig[toast.type] ?? typeConfig.info

  // Slide-in on mount
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => setVisible(true))
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  // Progress bar countdown
  useEffect(() => {
    const steps = DURATION / TICK
    const decrement = 100 / steps

    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        const next = prev - decrement
        if (next <= 0) {
          clearInterval(intervalRef.current)
          return 0
        }
        return next
      })
    }, TICK)

    return () => clearInterval(intervalRef.current)
  }, [])

  function handleClose() {
    setVisible(false)
    // Let the slide-out animation play before removing
    setTimeout(() => onRemove(toast.id), 300)
  }

  return (
    <div
      className={`
        relative w-80 max-w-[90vw] bg-copa-card border border-copa-border border-l-4
        ${config.border} rounded-lg shadow-2xl overflow-hidden
        transition-all duration-300 ease-out
        ${visible ? 'translate-x-0 opacity-100' : 'translate-x-16 opacity-0'}
      `}
      role="alert"
      aria-live="assertive"
    >
      {/* Main content */}
      <div className="flex items-start gap-3 p-3 pr-10">
        {/* Type icon */}
        <span
          className={`
            flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center
            text-sm font-bold ${config.iconBg}
          `}
        >
          {config.icon}
        </span>

        {/* Message */}
        <p className="text-sm text-white leading-snug pt-0.5 flex-1">{toast.message}</p>
      </div>

      {/* Close button */}
      <button
        onClick={handleClose}
        className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center
          text-gray-400 hover:text-white transition-colors rounded"
        aria-label="Fechar notificação"
      >
        <span className="text-lg leading-none">×</span>
      </button>

      {/* Progress bar */}
      <div className="h-0.5 bg-copa-border">
        <div
          className={`h-full ${config.bar} transition-none`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}

export function ToastContainer() {
  const { toasts, removeToast } = useToast()

  return (
    <div
      className="fixed top-20 right-4 z-[9999] flex flex-col gap-2 pointer-events-none"
      aria-label="Notificações"
    >
      {toasts.map((toast) => (
        <div key={toast.id} className="pointer-events-auto">
          <ToastItem toast={toast} onRemove={removeToast} />
        </div>
      ))}
    </div>
  )
}
