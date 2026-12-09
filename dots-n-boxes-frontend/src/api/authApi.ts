import {AuthResponse, AuthRequest, RegisterRequest} from '@types'
import {API_CONFIG} from '@config'
import {authClient} from './apiClient'

const authEndpoints = API_CONFIG.endpoints.auth

export const authApi = {
  login: async (credentials: AuthRequest): Promise<AuthResponse> => {
    const {data} = await authClient.post<AuthResponse>(authEndpoints.login, credentials)
    return data
  },

  register: async (credentials: RegisterRequest): Promise<AuthResponse> => {
    const {data} = await authClient.post<AuthResponse>(authEndpoints.register, credentials)
    return data
  },

  google: async (token: string | undefined): Promise<AuthResponse> => {
    const {data} = await authClient.post<AuthResponse>(authEndpoints.google, {token})
    return data
  },

  logout: () => authClient.delete(authEndpoints.logout),

  refreshToken: async (): Promise<string> => {
    const {data} = await authClient.post<{accessToken: string}>(authEndpoints.refresh)
    return data.accessToken
  }
}
