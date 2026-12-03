import {Repository} from 'typeorm'
import {PlayerEntity} from '@entities'
import {UserExistsError, InvalidCredentialsError} from '@errors'
import {GooglePlayer, IAuthRequest} from '@types'
import {comparePasswords, generateRandomPassword, getHashedPassword} from '@utils'


export class AuthService {
  constructor(private playerRepo: Repository<PlayerEntity>) {}

  async register(data: IAuthRequest): Promise<PlayerEntity> {
    const player = await this.playerRepo.findOne({
      where: [{name: data.name}]
    })

    if (player) {
      throw new UserExistsError(player.name)
    }

    const hashedPassword = await getHashedPassword(data.password)

    return await this.playerRepo.save({
      name: data.name,
      password: hashedPassword
    })
  }

  async registerWithGoogle(data: GooglePlayer): Promise<PlayerEntity> {
    const player = await this.playerRepo.findOne({
      where: [{google_id: data.googleId}]
    })

    if (player) {
      return player
    }

    const password = await generateRandomPassword()

    return await this.playerRepo.save({
      name: data.name,
      google_id: data.googleId,
      email: data.email,
      password
    })
  }

  async verifyCredentials(data: IAuthRequest): Promise<PlayerEntity> {
    const player = await this.playerRepo.findOne({
      where: {name: data.name},
      select: {id: true, name: true, password: true}
    })
    const isPasswordValid = player ? await comparePasswords(data.password, player.password) : false

    if (!player || !isPasswordValid) {
      throw new InvalidCredentialsError()
    }

    return player
  }
}
