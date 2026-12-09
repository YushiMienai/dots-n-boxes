export type RefreshToken = {
  id: string
  playerId: string
  tokenHash: string
  userAgent: string
  ipAddress: string
  isRevoked: boolean
}

export type GooglePlayer = {
  googleId: string
  name: string
  email: string
}
