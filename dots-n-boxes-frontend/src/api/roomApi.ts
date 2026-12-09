import {RoomResponse, RoomRequest, RoomSearch} from '@types'
import {API_CONFIG} from '@config'
import {apiClient} from './apiClient'

const roomsEndpoints = API_CONFIG.endpoints.rooms

export const roomApi = {
  getList: async (filters: RoomSearch): Promise<RoomResponse[]> => {
    const {data} = await apiClient.get<RoomResponse[]>(roomsEndpoints.list, {params: filters})
    return data as RoomResponse[]
  },

  createRoom: async (roomData: RoomRequest): Promise<RoomResponse> => {
    const {data} = await apiClient.post<RoomResponse>(roomsEndpoints.create, roomData)
    return data as RoomResponse
  },
}
