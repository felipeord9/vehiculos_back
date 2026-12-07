"use strict";

const { FALLAS_OM_TABLE, FallasOmSchema } = require('../models/fallasOmModel')

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable(FALLAS_OM_TABLE, FallasOmSchema);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable(FALLAS_OM_TABLE);
  },
};

