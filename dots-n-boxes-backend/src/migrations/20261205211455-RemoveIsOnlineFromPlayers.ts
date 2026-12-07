import {MigrationInterface, QueryRunner} from 'typeorm'

export class RemoveIsOnlineFromPlayers20261205211455 implements MigrationInterface {
  name = 'RemoveIsOnlineFromPlayers20261205211455'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('ALTER TABLE players DROP COLUMN is_online')
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('ALTER TABLE players ADD COLUMN is_online boolean NOT NULL DEFAULT false')
  }
}
