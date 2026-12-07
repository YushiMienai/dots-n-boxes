import {apiClient} from './apiClient'
import {API_CONFIG} from '@config'
import {IPlayer, IPlayerSearch, IProfile} from '@types'

const playerEndpoints = API_CONFIG.endpoints.player

export const playerApi = {
  findByName: async (name: string): Promise<IPlayerSearch[]> => {
    const {data} = await apiClient.get<IPlayerSearch[]>(playerEndpoints.findByName(name))
    return data
  },
  enterRoom: (id: string, password?: string) => apiClient.put(playerEndpoints.room.enter(id), {password}),
  leaveRoom: () => apiClient.delete(playerEndpoints.room.leave),
  getMe: (): Promise<IProfile> => apiClient.get(playerEndpoints.me).then(res => res.data),
  updateMe: (data: IPlayer) => apiClient.put(playerEndpoints.update, data),
  getCurrentRoom: async (): Promise<string | null> => {
    const {data} = await apiClient.get(playerEndpoints.room.current)
    return data.currentRoomId
  }
}
