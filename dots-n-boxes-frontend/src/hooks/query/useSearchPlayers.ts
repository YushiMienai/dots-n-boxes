import {useQuery} from '@tanstack/react-query'
import {PlayerPreview} from '@types'
import {playerApi} from '@api'

export const useSearchPlayers = (name: string) => {
  const trimmed = name.trim()

  return useQuery<PlayerPreview[]>({
    queryKey: ['players', 'search', trimmed],
    queryFn: () => playerApi.findByName(trimmed),
    enabled: trimmed.length >= 2 // Не дёргаем сервер при 1 букве или пустой строке
  })
}
