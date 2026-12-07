import {create} from 'zustand'
import {persist} from 'zustand/middleware'
import {socket} from '@utils'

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
      login: (id: string, name: string, accessToken: string) => {
        set({id, name, accessToken, isAuthenticated: true})
        socket.connect()
      },
      logout: () => {
        console.log('socket.disconnect')
        set(initialAuthState)
        socket.disconnect()
      },
      setAccessToken: (newToken: string) => set({accessToken: newToken})
    }),
    {
      name: 'auth-storage'
    }
  )
)
