import {PLUS_SMALL} from '@svg'

export const RoomsEmpty = () => {

  return (
    <div className='page-empty'>
      <div className='page-empty-icon'>
        <svg className='page-empty-icon-svg' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d={PLUS_SMALL} />
        </svg>
      </div>
      <h3 className='page-empty-title'>Нет доступных комнат</h3>
      <p className='page-empty-text'>Создайте первую комнату и пригласите друзей!</p>
    </div>
  )
}
