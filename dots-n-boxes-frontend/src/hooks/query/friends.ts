import {useQuery, useMutation, useQueryClient} from '@tanstack/react-query'
import {IFriendRequest, IPlayer} from '@types'
import {friendsApi} from '@api'

const FRIENDS_KEYS = {
  all: ['friends'] as const,
  list: ['friends', 'list'] as const,
  incoming: ['friends', 'incoming'] as const,
  outgoing: ['friends', 'outgoing'] as const,
}

// 1. Запросы (Queries)
export const useFriendsList = () => {
  return useQuery<IPlayer[]>({
    queryKey: FRIENDS_KEYS.list,
    queryFn: friendsApi.getList
  })
}

export const useIncomingRequests = () => {
  return useQuery<IFriendRequest[]>({
    queryKey: FRIENDS_KEYS.incoming,
    queryFn: friendsApi.getIncomingRequests
  })
}

export const useOutgoingRequests = () => {
  return useQuery<IFriendRequest[]>({
    queryKey: FRIENDS_KEYS.outgoing,
    queryFn: friendsApi.getOutgoingRequests
  })
}

// 2. Мутации (Mutations)
export const useSendFriendRequest = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (playerId: string) => friendsApi.sendRequest(playerId),
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: FRIENDS_KEYS.all})
    }
  })
}

export const useAcceptFriendRequest = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (requestId: string) => friendsApi.acceptRequest(requestId),
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: FRIENDS_KEYS.all})
    }
  })
}

export const useDeclineFriendRequest = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (requestId: string) => friendsApi.declineRequest(requestId),
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: FRIENDS_KEYS.all})
    }
  })
}

export const useRemoveFriend = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (friendId: string) => friendsApi.removeFriend(friendId),
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: FRIENDS_KEYS.all})
    }
  })
}
