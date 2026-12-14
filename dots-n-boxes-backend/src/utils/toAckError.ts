import {AppError} from '@errors'
import {SocketAck} from '@types'

type SocketAckFail = Extract<SocketAck, {success: false}>

export function toAckError(err: unknown): SocketAckFail {
  if (err instanceof AppError) {
    return {success: false, error: err.message, code: err.code, status: err.statusCode}
  }
  return {success: false, error: (err as Error)?.message ?? 'Unknown error'}
}