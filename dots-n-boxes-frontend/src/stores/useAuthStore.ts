import {create} from 'zustand'
import {persist} from 'zustand/middleware'

interface IAuthState {
  id: string
  name: string
  accessToken: string
  isAuthenticated: boolean
}

interface IAuthActions {
  login: (id: string, name: string, accessToken: string) => void
  logout: () => void
  setAccessToken: (newToken: string) => void
}

type AuthStore = IAuthState & IAuthActions

const initialAuthState = {
  id: '',
  name: '',
  accessToken: '',
  isAuthenticated: false,
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      ...initialAuthState,
      login: (id: string, name: string, accessToken: string) => set({id, name, accessToken, isAuthenticated: true}),
      logout: () => set(initialAuthState),
      setAccessToken: (newToken: string) => set({accessToken: newToken})
    }),
    {
      name: 'auth-storage'
    }
  )
)
