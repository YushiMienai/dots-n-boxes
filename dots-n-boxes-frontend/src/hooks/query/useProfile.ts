import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query'
import {playerApi} from '@api'
import {Profile} from '@types'

export const useProfile = () =>
  useQuery<Profile>({
    queryKey: ['profile'],
    queryFn: playerApi.getMe,
    staleTime: 30000,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true
  })

export const useUpdateProfile = () => {
  const queryClient = useQueryClient()
  useMutation({
    mutationFn: playerApi.updateMe,
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: ['profile']})
    }
  })
}
