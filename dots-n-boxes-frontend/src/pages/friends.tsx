import {useState} from 'react'
import {useFriendsList, useIncomingRequests, useOutgoingRequests} from '@hooks'
import {AddForm, FriendsTab, IncomingTab, OutgoingTab} from '@components'

type Tab = 'friends' | 'incoming' | 'outgoing'

export const Friends = () => {
  const [activeTab, setActiveTab] = useState<Tab>('friends')

  const {data: friends = []} = useFriendsList()
  const {data: incoming = []} = useIncomingRequests()
  const {data: outgoing = []} = useOutgoingRequests()


  return (
    <div className='page'>
      <div className='page-container'>
        <header className='page-header'>
          <h1 className='page-title'>Друзья</h1>
          <p className='page-subtitle'>Управляйте списком друзей и заявками</p>
        </header>

        <section className='page-card friends-card' aria-label='Управление друзьями'>
          <AddForm setActiveTab={setActiveTab}/>

          <div className='friends-tabs'>
            <button
              onClick={() => setActiveTab('friends')}
              className={`friends-tab ${activeTab === 'friends' ? 'is-active' : ''}`}
            >
              Мои друзья
              {friends.length > 0 && <span className='friends-tab-badge'>{friends.length}</span>}
            </button>

            <button
              onClick={() => setActiveTab('incoming')}
              className={`friends-tab ${activeTab === 'incoming' ? 'is-active' : ''}`}
            >
              Входящие
              {incoming.length > 0 && <span className='friends-tab-badge'>{incoming.length}</span>}
            </button>

            <button
              onClick={() => setActiveTab('outgoing')}
              className={`friends-tab ${activeTab === 'outgoing' ? 'is-active' : ''}`}
            >
              Исходящие
              {outgoing.length > 0 && <span className='friends-tab-badge'>{outgoing.length}</span>}
            </button>
          </div>

          {activeTab === 'friends' && <FriendsTab />}
          {activeTab === 'incoming' && <IncomingTab />}
          {activeTab === 'outgoing' && <OutgoingTab />}
        </section>
      </div>
    </div>
  )
}
