import {io} from 'socket.io-client'
import {useAuthStore} from '@stores'
import {API_CONFIG} from '@config'
import {authApi} from '@api'

export const socket = io(API_CONFIG.baseURL, {
  autoConnect: false,   // подключимся сами, когда понадобится
  /*reconnection: true,
  reconnectionAttempts: Infinity,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,*/
  auth: (cb) => {
    // Вызывается при каждом (пере)подключении — всегда свежий токен
    cb({token: useAuthStore.getState().accessToken})
  },
})

let isRefreshing = false

socket.on('connect_error', async (err) => {
  console.log('connection_error')
  if (err.message.includes('JWTExpired') && !isRefreshing) {
    isRefreshing = true
    try {
      const response = await authApi.refreshToken()
      // Убедитесь, что передаете именно строку токена:
      const newToken = typeof response === 'string' ? response : response.accessToken
      useAuthStore.getState().setAccessToken(newToken)
      if (!socket.connected) {
        socket.connect()
      }
    } catch {
      useAuthStore.getState().logout()
      window.location.href = '/login'
    } finally {
      isRefreshing = false
    }
  }
})
