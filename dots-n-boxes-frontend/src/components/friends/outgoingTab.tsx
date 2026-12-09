import {useDeclineFriendRequest, useOutgoingRequests} from '@hooks'
import {Tab} from './tab.tsx'

export const OutgoingTab = () => {
  const {data: outgoing = [], isPending} = useOutgoingRequests()
  const declineRequest = useDeclineFriendRequest()

  const buttons = (reqId: string) =>
    <button
      onClick={() => declineRequest.mutate(reqId)}
      disabled={declineRequest.isPending}
      className='text-sm text-gray-500 hover:text-red-600 font-medium whitespace-nowrap'
    >
      Отменить
    </button>

  return (
    <Tab
      isPending={isPending}
      list={outgoing}
      emptyTitle='Нет исходящих заявок'
      emptyText='Здесь отображаются отправленные вами приглашения.'
      buttons={buttons}
    >
    </Tab>
  )
}
