import { createContext, useContext, useState, useCallback, useRef } from 'react'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const timersRef = useRef({})

  const removeToast = useCallback((id) => {
    clearTimeout(timersRef.current[id])
    delete timersRef.current[id]
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const addToast = useCallback(
    (type, message) => {
      const id = crypto.randomUUID()
      const expiresAt = Date.now() + 3500

      setToasts((prev) => [...prev, { id, type, message, expiresAt }])

      timersRef.current[id] = setTimeout(() => {
        removeToast(id)
      }, 3500)

      return id
    },
    [removeToast]
  )

  const success = useCallback((message) => addToast('success', message), [addToast])
  const error = useCallback((message) => addToast('error', message), [addToast])
  const info = useCallback((message) => addToast('info', message), [addToast])

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast, success, error, info }}>
      {children}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) {
    throw new Error('useToast deve ser usado dentro de <ToastProvider>')
  }
  return ctx
}
