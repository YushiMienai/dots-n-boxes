import {useState, useEffect, SubmitEvent} from 'react'
import {useSendFriendRequest, useSearchPlayers} from '@hooks'
import {IPlayerSearch} from '@types'

interface AddFormProps {
  setActiveTab: (tab: 'friends' | 'incoming' | 'outgoing') => void
}

export const AddForm = ({setActiveTab}: AddFormProps) => {
  const sendRequest = useSendFriendRequest()

  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [selectedPlayer, setSelectedPlayer] = useState<IPlayerSearch | null>(null)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  // Задержка 300мс, чтобы не отправлять запрос на каждую букву
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300)
    return () => clearTimeout(timer)
  }, [query])

  const {data: results = [], isFetching} = useSearchPlayers(
    selectedPlayer ? '' : debouncedQuery
  )

  const handleInputChange = (value: string) => {
    setQuery(value)
    setSelectedPlayer(null)
    setIsDropdownOpen(true)
  }

  const handleSelectPlayer = (player: IPlayerSearch) => {
    setSelectedPlayer(player)
    setQuery(player.name)
    setIsDropdownOpen(false)
  }

  const handleSendSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Отправляем либо ID выбранного из списка игрока, либо введённый вручную UUID
    const targetId = selectedPlayer ? selectedPlayer.id : query.trim()
    if (!targetId) return

    sendRequest.mutate(targetId, {
      onSuccess: () => {
        setQuery('')
        setDebouncedQuery('')
        setSelectedPlayer(null)
        setActiveTab('outgoing')
      }
    })
  }

  const showDropdown = isDropdownOpen && !selectedPlayer && debouncedQuery.trim().length >= 2

  return (
    <>
      <form onSubmit={handleSendSubmit} className='friends-add-form'>
        <div className='friends-search-wrapper'>
          <input
            type='text'
            className='input w-full px-3 py-2 text-sm'
            placeholder='Введите имя игрока или его ID...'
            value={query}
            onChange={(e) => handleInputChange(e.target.value)}
            onFocus={() => setIsDropdownOpen(true)}
            onBlur={() => setTimeout(() => setIsDropdownOpen(false), 150)}
          />

          {showDropdown && (
            <div className='friends-search-dropdown'>
              {isFetching ? (
                <div className='px-4 py-3 text-sm text-gray-500'>Поиск...</div>
              ) : results.length === 0 ? (
                <div className='px-4 py-3 text-sm text-gray-500'>Игроки не найдены</div>
              ) : (
                results.map(player => (
                  <button
                    key={player.id}
                    type='button'
                    onMouseDown={() => handleSelectPlayer(player)}
                    className='friends-search-item w-full text-left'
                  >
                    <div className='flex items-center gap-2.5 min-w-0'>
                      <div className='w-7 h-7 rounded-full bg-sky-600 text-white flex items-center justify-center text-xs font-semibold shrink-0'>
                        {player.name.slice(0, 1).toUpperCase()}
                      </div>
                      <span className='text-sm font-medium text-gray-900 truncate'>
                        {player.name}
                      </span>
                    </div>
                    <span className='text-xs text-sky-600 font-medium shrink-0'>
                      Выбрать
                    </span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        <button
          type='submit'
          disabled={!query.trim() || sendRequest.isPending}
          className='btn-primary px-5 py-2 text-sm shrink-0 whitespace-nowrap'
        >
          {sendRequest.isPending ? 'Отправка...' : 'Добавить в друзья'}
        </button>
      </form>

      {sendRequest.isError && (
        <p className='page-error text-sm pt-3'>
          Не удалось отправить заявку. Проверьте имя или ID игрока.
        </p>
      )}
    </>
  )
}
