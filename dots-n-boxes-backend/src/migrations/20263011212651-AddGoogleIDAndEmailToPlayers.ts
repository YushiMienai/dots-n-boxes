import {MigrationInterface, QueryRunner} from 'typeorm'

export class AddGoogleIDAndEmailToPlayers20263011212651 implements MigrationInterface {
  name = 'AddGoogleIDAndEmailToPlayers20263011212651'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE game_rooms
      ADD COLUMN google_id text UNIQUE,
      ADD COLUMN email text UNIQUE
    `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE game_rooms
      DROP google_id,
      DROP email
    `)
  }
}
