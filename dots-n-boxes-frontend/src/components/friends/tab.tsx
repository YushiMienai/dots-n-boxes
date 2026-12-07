import {JSX} from 'react'
import {IFriendRequest} from '@types'

interface TabProps {
  isPending: boolean
  list: IFriendRequest[]
  emptyTitle: string
  emptyText: string
  buttons: (regId: string) => JSX.Element
}

export const Tab = ({isPending, list, emptyTitle, emptyText, buttons}: TabProps) => {

  if (isPending) {
    return <p className='py-8 text-sm text-gray-500'>Загрузка заявок...</p>
  }

  if (list.length === 0) {
    return (
      <div className='friends-empty'>
        <h3 className='page-empty-title'>{emptyTitle}</h3>
        <p className='page-empty-text'>{emptyText}</p>
      </div>
    )
  }

  return (
    <div className='friends-list'>
      {list.map(req => (
        <div key={req.id} className='friend-row'>
          <div className='friend-info'>
            <div className='friend-avatar'>
              {req.player.name.slice(0, 1).toUpperCase()}
            </div>
            <div className='friend-name'>{req.player.name}</div>
          </div>
          {buttons(req.id)}
        </div>
      ))}
    </div>
  )
}
