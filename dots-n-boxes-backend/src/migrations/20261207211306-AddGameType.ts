import {MigrationInterface, QueryRunner} from 'typeorm'

export class AddGameType20261207211306 implements MigrationInterface {
  name = 'AddGameType20261207211306'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE game_rooms
      ADD COLUMN game_type TEXT NOT NULL DEFAULT 'classic',
      ADD CONSTRAINT chk_game_rooms_game_type CHECK (game_type IN ('classic', 'blitz'))
    `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE game_rooms
      DROP CONSTRAINT chk_game_rooms_game_type,
      DROP COLUMN game_type
    `)
  }
}
