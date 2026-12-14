export type SocketAck<T = void> =
  | {success: true; data?: T}
  | {success: false; error: string; code?: string; status?: number}
