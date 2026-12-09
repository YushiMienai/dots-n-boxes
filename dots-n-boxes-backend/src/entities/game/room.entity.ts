import {Entity, PrimaryGeneratedColumn, Column, OneToMany, OneToOne, CreateDateColumn} from 'typeorm'
import {PlayerEntity} from './player.entity'
import {GameStateEntity} from './gameState.entity'
import {EAccessLevel, EGameType, GameState, Player} from '@types'

@Entity('game_rooms')
export class RoomEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column({type: 'varchar', length: 100})
  name: string

  @Column({type: 'varchar', length: 100, select: false, default: ''})
  password: string | null

  @Column({type: 'int', default: 2})
  maxPlayers: number

  @Column({type: 'int', default: 10})
  boardSize: number

  @Column({type: 'text', default: EGameType.CLASSIC})
  gameType: EGameType

  @Column({type: 'text', default: EAccessLevel.PUBLIC})
  accessLevel: string

  @OneToMany(() => PlayerEntity, player => player.gameRoom)
  players: Player[]

  @OneToOne(() => GameStateEntity, gameState => gameState.gameRoom)
  gameState: GameState

  @CreateDateColumn({type: 'timestamptz'})
  createdAt: Date
}
