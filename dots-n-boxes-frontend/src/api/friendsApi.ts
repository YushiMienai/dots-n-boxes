import {FriendRequest, Player} from '@types'
import {API_CONFIG} from '@config'
import {apiClient} from './apiClient'

interface ActionResponse {
  success: boolean
  message: string
}

const friendsEndpoints = API_CONFIG.endpoints.friends

export const friendsApi = {
  getList: async (): Promise<Player[]> => {
    const {data} = await apiClient.get<Player[]>(friendsEndpoints.list)
    return data
  },

  getIncomingRequests: async (): Promise<FriendRequest[]> => {
    const {data} = await apiClient.get<FriendRequest[]>(friendsEndpoints.incomingRequests)
    return data
  },

  getOutgoingRequests: async (): Promise<FriendRequest[]> => {
    const {data} = await apiClient.get<FriendRequest[]>(friendsEndpoints.outgoingRequests)
    return data
  },

  sendRequest: async (playerId: string): Promise<ActionResponse> => {
    const {data} = await apiClient.post<ActionResponse>(friendsEndpoints.sendRequest(playerId))
    return data
  },

  acceptRequest: async (requestId: string): Promise<ActionResponse> => {
    const {data} = await apiClient.post<ActionResponse>(friendsEndpoints.acceptRequest(requestId))
    return data
  },

  declineRequest: async (requestId: string): Promise<ActionResponse> => {
    const {data} = await apiClient.delete<ActionResponse>(friendsEndpoints.declineRequest(requestId))
    return data
  },

  removeFriend: async (friendId: string): Promise<ActionResponse> => {
    const {data} = await apiClient.delete<ActionResponse>(friendsEndpoints.removeFriend(friendId))
    return data
  }
}
