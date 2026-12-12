import {apiClient} from './apiClient'
import {API_CONFIG} from '@config'
import {Player, PlayerPreview, Profile} from '@types'

const playerEndpoints = API_CONFIG.endpoints.player

export const playerApi = {
  findByName: async (name: string): Promise<PlayerPreview[]> => {
    const {data} = await apiClient.get<PlayerPreview[]>(playerEndpoints.findByName(name))
    return data
  },
  enterRoom: (id: string, password?: string) => apiClient.put(playerEndpoints.room.enter(id), {password}),
  leaveRoom: () => apiClient.delete(playerEndpoints.room.leave),
  getMe: (): Promise<Profile> => apiClient.get(playerEndpoints.me).then(res => res.data),
  updateMe: (data: Player) => apiClient.put(playerEndpoints.update, data),
  getCurrentRoom: async (): Promise<string | null> => {
    const {data} = await apiClient.get(playerEndpoints.room.current)
    return data.currentRoomId
  }
}
