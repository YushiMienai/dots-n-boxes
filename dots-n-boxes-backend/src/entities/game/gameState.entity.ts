import {Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn, ManyToOne} from 'typeorm'
import {Line, Cell, EGameStatus} from '@types'
import {PlayerEntity} from './player.entity'
import {RoomEntity} from './room.entity'

@Entity('game_states')
export class GameStateEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column({type: 'jsonb'})
  horizontalLines: Line[]

  @Column({type: 'jsonb'})
  verticalLines: Line[]

  @Column({type: 'jsonb'})
  cells: Cell[]

  @Column({
    type: 'enum',
    enum: EGameStatus,
    default: EGameStatus.WAITING
  })
  status: EGameStatus

  @ManyToOne(() => PlayerEntity, {nullable: true})
  @Column({type: 'uuid', nullable: true})
  activePlayerId: string

  @ManyToOne(() => PlayerEntity, {nullable: true})
  @Column({type: 'uuid', nullable: true})
  winnerId: string

  @OneToOne(() => RoomEntity, gameRoom => gameRoom.gameState, {onDelete: 'CASCADE'})
  @JoinColumn()
  gameRoom: RoomEntity

  @Column({type: 'uuid'})
  gameRoomId: string
}
