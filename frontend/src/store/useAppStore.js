import { create } from 'zustand'

const SESSION_KEY = 'copa2026_session_id'

function getSessionId() {
  let id = sessionStorage.getItem(SESSION_KEY)
  if (!id) {
    id = crypto.randomUUID()
    sessionStorage.setItem(SESSION_KEY, id)
  }
  return id
}

const useAppStore = create((set, get) => ({
  sessionId: getSessionId(),
  bolaoAtivo: null,
  palpites: {},
  setBolaoAtivo: (bolao) => set({ bolaoAtivo: bolao }),
  setPalpite: (jogoId, gols_a, gols_b) => set((state) => ({
    palpites: { ...state.palpites, [jogoId]: { gols_a, gols_b } }
  })),
}))

export default useAppStore
