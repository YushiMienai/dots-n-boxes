import {useFriendsList, useRemoveFriend} from '@hooks'
import {USERS} from '@svg'

export const FriendsTab = () => {
  const {data: friends = [], isPending} = useFriendsList()
  const removeFriend = useRemoveFriend()

  if (isPending) {
    return <p className='py-8 text-sm text-gray-500'>Загрузка списка...</p>
  }

  if (friends.length === 0) {
    return (
      <div className='friends-empty'>
        <div className='page-empty-icon'>
          <svg className='page-empty-icon-svg' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d={USERS} />
          </svg>
        </div>
        <h3 className='page-empty-title'>Список друзей пуст</h3>
        <p className='page-empty-text'>Скопируйте ID друга из его профиля и отправьте заявку выше.</p>
      </div>
    )
  }

  return (
    <div className='friends-list'>
      {friends.map(friend => (
        <div key={friend.id} className='friend-row'>
          <div className='friend-info'>
            <div className='friend-avatar'>
              {friend.name.slice(0, 1).toUpperCase()}
            </div>
            <div className='min-w-0'>
              <div className='friend-name'>{friend.name}</div>
              <div className='profile-status'>
                <span className={`profile-status-dot${friend.isOnline ? ' is-online' : ''}`} />
                <span>{friend.isOnline ? 'Онлайн' : 'Не в сети'}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => removeFriend.mutate(friend.id)}
            disabled={removeFriend.isPending}
            className='text-sm text-red-600 hover:text-red-700 font-medium px-2 py-1'
          >
            Удалить
          </button>
        </div>
      ))}
    </div>
  )
}
