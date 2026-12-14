import {keepPreviousData, useMutation, useQuery} from '@tanstack/react-query'
import {roomApi} from '@api'
import {useNavigate} from 'react-router-dom'
import {usePlayerStore} from '@stores'
import {RoomResponse, RoomSearch} from '@types'


export const useRoomsList = (filters: RoomSearch) =>
  useQuery<RoomResponse[]>({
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
    onSuccess: (data: RoomResponse) => {
      enterRoom(data.id)
      navigate(`/rooms/${data.id}`)
    }
  })
}
//4d2fde83-2f15-4c98-82a0-3ae3067cd338
