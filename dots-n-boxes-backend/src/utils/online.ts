import {Server} from 'socket.io'

export function isPlayerOnline(io: Server, playerId: string): boolean {
  for (const socket of io.sockets.sockets.values()) {
    if (socket.data.playerId === playerId) {
      return true
    }
  }
  return false
}

// Или получить Set всех онлайн-игроков сразу (удобно для списка друзей!):
export function getOnlinePlayerIds(io: Server): Set<string> {
  const onlineIds = new Set<string>()
  for (const socket of io.sockets.sockets.values()) {
    if (socket.data.playerId) {
      onlineIds.add(socket.data.playerId)
    }
  }
  return onlineIds
}
