import {keepPreviousData, useMutation, useQuery} from '@tanstack/react-query'
import {roomApi} from '@api'
import {useNavigate} from 'react-router-dom'
import {usePlayerStore} from '@stores'
import {IRoomResponse, RoomSearch} from '@types'


export const useRoomsList = (filters: RoomSearch) =>
  useQuery<IRoomResponse[]>({
    queryKey: ['rooms', filters],
    queryFn: () => roomApi.getList(filters),
    placeholderData: keepPreviousData,
    staleTime: 30000,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true
  })

export const useCreateRoom = () => {
  const navigate = useNavigate()
  const enterRoom = usePlayerStore(state => state.enterRoom)

  return useMutation({
    mutationFn: roomApi.createRoom,
    onSuccess: (data: IRoomResponse) => {
      enterRoom(data.id)
      navigate(`/rooms/${data.id}`)
    }
  })
}
