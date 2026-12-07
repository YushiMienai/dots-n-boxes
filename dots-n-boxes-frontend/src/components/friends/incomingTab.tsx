import {useAcceptFriendRequest, useDeclineFriendRequest, useIncomingRequests} from '@hooks'
import {Tab} from './tab.tsx'

export const IncomingTab = () => {
  const {data: incoming = [], isPending} = useIncomingRequests()
  const acceptRequest = useAcceptFriendRequest()
  const declineRequest = useDeclineFriendRequest()

  const buttons = (reqId: string) =>
    <div className='friend-actions'>
      <button
        onClick={() => acceptRequest.mutate(reqId)}
        disabled={acceptRequest.isPending}
        className='btn-primary px-4 py-1.5 text-sm whitespace-nowrap'
      >
        Принять
      </button>
      <button
        onClick={() => declineRequest.mutate(reqId)}
        disabled={declineRequest.isPending}
        className='px-3 py-1.5 text-sm text-gray-500 hover:text-gray-900 whitespace-nowrap'
      >
        Отклонить
      </button>
    </div>

  return (
    <Tab
      isPending={isPending}
      list={incoming}
      emptyTitle='Нет входящих заявок'
      emptyText='Когда кто-то захочет добавить вас в друзья, заявка появится здесь.'
      buttons={buttons}
    >
    </Tab>
  )
}
