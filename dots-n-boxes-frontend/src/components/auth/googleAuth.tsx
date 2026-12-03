import {GoogleLogin} from '@react-oauth/google'
import toast from 'react-hot-toast'
import {useGoogleAuth} from '@hooks'

export function GoogleAuthButton() {
  const {mutate: googleAuth} = useGoogleAuth()

  return (
    <GoogleLogin
      onSuccess={(credentialResponse) => {
        if (!credentialResponse.credential) {
          toast.error('Не удалось получить токен от Google')
          return
        }
        googleAuth(credentialResponse.credential)
      }}
      onError={() => {
        toast.error('Ошибка входа через Google')
      }}
    />
  )
}
