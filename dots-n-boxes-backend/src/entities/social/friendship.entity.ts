import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn
} from 'typeorm'
import {EFriendshipStatus, IFriendship} from '@types'
import {PlayerEntity} from '../game/player.entity'

/**
 * Одна строка = одна пара игроков (канонический порядок: userAId < userBId).
 * Статусы: pending (заявка), accepted (дружба).
 * Отклонённые/отменённые/удалённые связи удаляются строкой (без истории).
 */
@Entity('friendships')
export class FriendshipEntity implements IFriendship {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column({type: 'uuid'})
  userAId: string

  @ManyToOne(() => PlayerEntity, {onDelete: 'CASCADE'})
  @JoinColumn({name: 'user_a_id'})
  userA: PlayerEntity

  @Column({type: 'uuid'})
  userBId: string

  @ManyToOne(() => PlayerEntity, {onDelete: 'CASCADE'})
  @JoinColumn({name: 'user_b_id'})
  userB: PlayerEntity

  @Column({type: 'text', default: EFriendshipStatus.PENDING})
  status: EFriendshipStatus

  @Column({type: 'uuid'})
  requestedById: string

  @CreateDateColumn({type: 'timestamptz'})
  createdAt: Date

  @UpdateDateColumn({type: 'timestamptz'})
  updatedAt: Date
}
