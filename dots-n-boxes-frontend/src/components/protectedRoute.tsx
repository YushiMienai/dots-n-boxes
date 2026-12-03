import {Navigate, useLocation} from 'react-router-dom'
import {ReactNode} from 'react'
import {useAuthStore} from '@stores'

interface ProtectedRouteProps {
  children: ReactNode
}

export const ProtectedRoute = ({children}: ProtectedRouteProps) => {
  const {isAuthenticated} = useAuthStore()
  const location = useLocation()

  if (!isAuthenticated) {
    return (
      <Navigate
        replace
        to='/login'
        state={{from: location}}
      />
    )
  }

  return <>{children}</>
}
