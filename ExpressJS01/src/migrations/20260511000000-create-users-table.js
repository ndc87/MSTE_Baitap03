'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('users', {
      id: {
        type:          Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey:    true,
        allowNull:     false,
      },
      email: {
        type:      Sequelize.STRING(255),
        unique:    true,
        allowNull: false,
      },
      password: {
        type:      Sequelize.STRING(255),
        allowNull: false,
      },
      firstName: {
        type:      Sequelize.STRING(100),
        allowNull: false,
      },
      lastName: {
        type:      Sequelize.STRING(100),
        allowNull: false,
      },
      roleId: {
        type:         Sequelize.INTEGER,
        allowNull:    false,
        defaultValue: 2,
      },
      createdAt: {
        type:      Sequelize.DATE,
        allowNull: false,
      },
      updatedAt: {
        type:      Sequelize.DATE,
        allowNull: false,
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('users');
  },
};
