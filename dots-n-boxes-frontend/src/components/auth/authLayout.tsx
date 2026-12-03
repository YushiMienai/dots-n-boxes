import {ReactNode} from 'react'
import {GoogleAuthButton} from './googleAuth.tsx'

interface IAuthLayout {
  children: ReactNode
  links?: ReactNode
}

export const AuthLayout = ({children, links}: IAuthLayout) => {

  return (
    <div className='pageContainer bgGradientBlue'>
      <div className='card'>
        {children}
        {links ? <div className='linksContainer'>{links}</div> : <></>}
        <GoogleAuthButton />
      </div>
    </div>
  )
}
