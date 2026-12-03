import {MigrationInterface, QueryRunner} from 'typeorm'

export class MoveGoogleIDAndEmailToPlayers20261201005700 implements MigrationInterface {
  name = 'MoveGoogleIDAndEmailToPlayers20261201005700'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE players
      ADD COLUMN google_id text UNIQUE,
      ADD COLUMN email text UNIQUE
    `)
    await queryRunner.query(`
      ALTER TABLE game_rooms
      DROP COLUMN google_id,
      DROP COLUMN email
    `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE players
      DROP google_id,
      DROP email
    `)
    await queryRunner.query(`
      ALTER TABLE game_rooms
      ADD COLUMN google_id text UNIQUE,
      ADD COLUMN email text UNIQUE
    `)
  }
}
