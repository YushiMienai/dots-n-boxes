import {MigrationInterface, QueryRunner} from 'typeorm'

export class FixGameRoomIdNullable20251113155453 implements MigrationInterface {
  name = 'FixGameRoomIdNullable20251113155453'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE players 
            ALTER COLUMN game_room_id DROP NOT NULL
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE players 
            ALTER COLUMN game_room_id SET NOT NULL
        `)
  }
}
