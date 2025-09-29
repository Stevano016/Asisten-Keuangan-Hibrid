const { DataTypes } = require('sequelize');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Add receipt column to Transactions table
    await queryInterface.addColumn('Transactions', 'receipt', {
      type: DataTypes.TEXT,
      allowNull: true
    });
  },

  down: async (queryInterface, Sequelize) => {
    // Remove receipt column from Transactions table
    await queryInterface.removeColumn('Transactions', 'receipt');
  }
};