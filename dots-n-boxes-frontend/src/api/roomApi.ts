import {IRoomResponse, IRoomRequest, RoomSearch} from '@types'
import {API_CONFIG} from '@config'
import {apiClient} from './apiClient'

const roomsEndpoints = API_CONFIG.endpoints.rooms

export const roomApi = {
  getList: async (filters: RoomSearch): Promise<IRoomResponse[]> => {
    const {data} = await apiClient.get<IRoomResponse[]>(roomsEndpoints.list, {params: filters})
    return data as IRoomResponse[]
  },

  createRoom: async (roomData: IRoomRequest): Promise<IRoomResponse> => {
    const {data} = await apiClient.post<IRoomResponse>(roomsEndpoints.create, roomData)
    return data as IRoomResponse
  },
}
