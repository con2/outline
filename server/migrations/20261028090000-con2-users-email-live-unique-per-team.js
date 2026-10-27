"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    // Upstream allows the same email in different teams, and its tests rely on
    // it, so the guard against two live accounts sharing an email is per team.
    await queryInterface.sequelize.query(
      `CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS "users_team_email_live_uk"
        ON "users" ("teamId", "email") WHERE "deletedAt" IS NULL;`
    );
    await queryInterface.sequelize.query(
      'DROP INDEX CONCURRENTLY IF EXISTS "users_email_live_uk";'
    );
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query(
      `CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS "users_email_live_uk"
        ON "users" ("email") WHERE "deletedAt" IS NULL;`
    );
    await queryInterface.sequelize.query(
      'DROP INDEX CONCURRENTLY IF EXISTS "users_team_email_live_uk";'
    );
  },
};
