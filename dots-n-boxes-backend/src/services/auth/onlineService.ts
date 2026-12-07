export class OnlineService {
  private onlinePlayers = new Map<string, Set<string>>()

  setPlayerOnline(playerId: string, socketId: string, isOnline: boolean) {
    console.log('onlinePlayers', this.onlinePlayers)
    console.log('setPlayerOnline', playerId, socketId, isOnline)
    if (isOnline) {
      if (!this.onlinePlayers.has(playerId)) {
        this.onlinePlayers.set(playerId, new Set())
      }
      this.onlinePlayers.get(playerId)!.add(socketId)
    } else {
      const sockets = this.onlinePlayers.get(playerId)
      if (!sockets) return

      sockets.delete(socketId)
      if (sockets.size === 0) {
        console.log('delete from online', playerId)
        this.onlinePlayers.delete(playerId)
      }
    }
  }

  isOnline(playerId: string): boolean {
    console.log('onlinePlayers', this.onlinePlayers)
    return this.onlinePlayers.has(playerId)
  }
}
