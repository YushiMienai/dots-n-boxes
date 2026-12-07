import {useEffect} from 'react'
import {Outlet} from 'react-router-dom'
import {Toaster} from 'react-hot-toast'
import {Menu} from '@components'
import {useAuthStore} from '@stores'
import {socket} from '@utils'

export const App = () => {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated)
  useEffect(() => {
    if (isAuthenticated) {
      if (!socket.connected) socket.connect()
    } else {
      if (socket.connected) socket.disconnect()
    }
  }, [isAuthenticated])

  return (
    <>
      <Toaster
        position='top-right'
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#10b981',
              secondary: 'white',
            },
          },
          error: {
            duration: 4000,
            iconTheme: {
              primary: '#ef4444',
              secondary: 'white',
            },
          },
        }}
      />
      <Menu />
      <main className='pt-16'>
        <Outlet />
      </main>
    </>
  )
}
