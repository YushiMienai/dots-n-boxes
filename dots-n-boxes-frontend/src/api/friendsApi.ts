import {IFriendRequest, IPlayer} from '@types'
import {API_CONFIG} from '@config'
import {apiClient} from './apiClient'

interface ActionResponse {
  success: boolean
  message: string
}

const friendsEndpoints = API_CONFIG.endpoints.friends

export const friendsApi = {
  getList: async (): Promise<IPlayer[]> => {
    const {data} = await apiClient.get<IPlayer[]>(friendsEndpoints.list)
    return data
  },

  getIncomingRequests: async (): Promise<IFriendRequest[]> => {
    const {data} = await apiClient.get<IFriendRequest[]>(friendsEndpoints.incomingRequests)
    return data
  },

  getOutgoingRequests: async (): Promise<IFriendRequest[]> => {
    const {data} = await apiClient.get<IFriendRequest[]>(friendsEndpoints.outgoingRequests)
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
