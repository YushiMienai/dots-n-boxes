export interface IRefreshToken {
  id: string
  playerId: string
  tokenHash: string
  userAgent: string
  ipAddress: string
  isRevoked: boolean
}

export interface GooglePlayer {
  googleId: string
  name: string
  email: string
}
