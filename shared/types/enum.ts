export enum EGameStatus {
  WAITING = 'WAITING',
  IN_PROGRESS = 'IN_PROGRESS',
  FINISHED = 'FINISHED'
}

export enum EAccessLevel {
  PUBLIC = 'public',
  PASSWORD = 'password',
  FRIENDS_ONLY = 'friends_only',
  INVITE_ONLY = 'invite_only',
}

export enum EGameType {
  CLASSIC = 'classic',
  BLITZ = 'blitz',
}

export enum EFriendshipStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
}
