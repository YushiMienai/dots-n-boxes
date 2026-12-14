import {socket} from './socket'
import {SocketAck} from '@types'

export class SocketError extends Error {
  constructor(message: string, public code?: string, public status?: number) {
    super(message)
    this.name = 'SocketError'
  }
}

export async function emitAck<T = void>(
  event: string,
  payload?: unknown,
  timeoutMs = 10_000,
): Promise<T> {
  if (!socket.connected) {
    throw new Error('Нет соединения с сервером')
  }

  // Встроенный таймаут Socket.IO сам вернёт ошибку err, если сервер не ответит вовремя
  const res: SocketAck<T> = payload === undefined
    ? await socket.timeout(timeoutMs).emitWithAck(event)
    : await socket.timeout(timeoutMs).emitWithAck(event, payload)

  if (!res || typeof res !== 'object' || !res.success) {
    const e = res as Extract<SocketAck<T>, {success: false}>
    throw new SocketError(e?.error ?? 'Ошибка выполнения запроса', e?.code, e?.status)
  }

  return res.data as T
}
