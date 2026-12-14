import {AppDataSource} from '@database'
import {PlayerEntity} from '@entities'
import {ILike} from 'typeorm'

export class PlayerService {
  private playerRepo = AppDataSource.getRepository(PlayerEntity)

  async getById(id: string | undefined): Promise<PlayerEntity | null> {
    return await this.playerRepo.findOne({where: {id}})
  }

  async getByGoogleId(googleId: string): Promise<PlayerEntity | null> {
    return await this.playerRepo.findOne({where: {google_id: googleId}})
  }

  async getManyByName(name: string): Promise<PlayerEntity[] | []> {
    const escapedName = name.trim().replace(/[%_\\]/g, '\\$&')
    return await this.playerRepo.find({
      where: {name: ILike(`%${escapedName}%`)},
      select: {id: true, name: true},
      take: 10
    })
  }
}
