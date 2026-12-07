import {Loader} from '@components'
import {useProfile} from '@hooks'
import {getErrorMessage} from '@utils'

export const Profile = () => {
  const {data: profile, isLoading, error} = useProfile()

  if (isLoading) {
    return <Loader title='Загрузка профиля...' />
  }

  if (error) {
    return (
      <div className='page'>
        <div className='page-container'>
          <div className='page-card profile-card page-error' role='alert'>
            <h1 className='page-title'>Не удалось загрузить профиль</h1>
            <p>{getErrorMessage(error)}</p>
          </div>
        </div>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className='page'>
        <div className='page-container'>
          <div className='page-card profile-card page-error' role='alert'>
            <h1 className='page-title'>Профиль не найден</h1>
          </div>
        </div>
      </div>
    )
  }
  const joinedAt = new Date(profile.joinedAt)
  const joinedDate = Number.isNaN(joinedAt.getTime())
    ? 'Не указана'
    : joinedAt.toLocaleDateString('ru-RU', {year: 'numeric', month: 'long', day: 'numeric'})

  return (
    <div className='page'>
      <div className='page-container'>
        <header className='page-header'>
          <h1 className='page-title'>Профиль</h1>
          <p className='page-subtitle'>Информация о вашем аккаунте</p>
        </header>

        <section className='page-card profile-card' aria-label='Информация о профиле'>
          <div className='profile-summary'>
            <div>
              <h2 className='profile-name'>{profile.name}</h2>
              <p className='profile-status'>
                <span className={`profile-status-dot${profile.isOnline ? ' is-online' : ''}`} />
                {profile.isOnline ? 'Онлайн' : 'Не в сети'}
              </p>
            </div>
          </div>

          <dl className='profile-details'>
            <div className='profile-detail'>
              <dt>Email</dt>
              <dd>{profile.email || 'Не указан'}</dd>
            </div>
            <div className='profile-detail'>
              <dt>Дата регистрации</dt>
              <dd>{joinedDate}</dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  )
}
