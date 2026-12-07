"use strict";

const { ORDEN_MANTENIMIENTO_TABLE, OrdenMantenimientoSchema } = require('../models/ordenMantenimientoModel')

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable(ORDEN_MANTENIMIENTO_TABLE, OrdenMantenimientoSchema);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable(ORDEN_MANTENIMIENTO_TABLE);
  },
};
