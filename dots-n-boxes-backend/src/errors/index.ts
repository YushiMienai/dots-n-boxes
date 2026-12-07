export {AppError} from './appErrors'
export {InvalidCredentialsError, InvalidTokenError} from './authErrors'
export {UserExistsError} from './conflictErrors'
export {RoomNotFound, RoomFullError} from './gameErrors'
export {
  FriendshipNotFound,
  AlreadyFriendsError,
  SelfFriendshipError,
  PlayerNotFoundForFriendship,
  ForbiddenFriendshipAction
} from './socialErrors'
