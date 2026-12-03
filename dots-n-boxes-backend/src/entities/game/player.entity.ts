import {Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn} from 'typeorm'
import {RoomEntity} from './room.entity'
import {IPlayer} from '@types'

@Entity('players')
export class PlayerEntity implements IPlayer {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column({type: 'text', nullable: true})
  google_id: string | null

  @Column({type: 'text', nullable: true})
  email: string | null

  @Column({type: 'varchar', length: 50})
  name: string

  @Column({type: 'varchar', length: 100, select: false})
  password: string

  @Column({type: 'boolean', default: true})
  isOnline: boolean

  @ManyToOne(() => RoomEntity, room => room.players, {
    nullable: true,
    onDelete: 'SET NULL'
  })
  gameRoom: RoomEntity | null

  @Column({type: 'uuid', nullable: true})
  gameRoomId: string | null

  @CreateDateColumn({type: 'timestamptz'})
  joinedAt: Date

}
