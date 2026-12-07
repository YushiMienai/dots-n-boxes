import {MigrationInterface, QueryRunner} from 'typeorm'

export class CreateFriendshipsTable20261204122011 implements MigrationInterface {
  name = 'CreateFriendshipsTable20261204122011'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE friendships (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_a_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
        user_b_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
        status TEXT NOT NULL DEFAULT 'pending',
        requested_by_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        CONSTRAINT friendships_status_valid
          CHECK (status IN ('pending', 'accepted')),
        CONSTRAINT friendships_canonical_order
          CHECK (user_a_id < user_b_id),
        CONSTRAINT friendships_requested_by_is_participant
          CHECK (requested_by_id = user_a_id OR requested_by_id = user_b_id),
        CONSTRAINT friendships_unique_pair
          UNIQUE (user_a_id, user_b_id)
      )
    `)

    await queryRunner.query('CREATE INDEX idx_friendships_user_b_id ON friendships(user_b_id)')

    await queryRunner.query('CREATE INDEX idx_friendships_status_requested_by ON friendships(status, requested_by_id)')
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP INDEX idx_friendships_status_requested_by')
    await queryRunner.query('DROP INDEX idx_friendships_user_b_id')
    await queryRunner.query('DROP TABLE friendships')
  }
}
