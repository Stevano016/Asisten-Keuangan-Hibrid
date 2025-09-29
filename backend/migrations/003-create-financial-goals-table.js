const { DataTypes } = require('sequelize');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('FinancialGoals', {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      name: {
        type: DataTypes.STRING(255),
        allowNull: false
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      targetAmount: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: false,
        validate: {
          min: 0
        }
      },
      currentAmount: {
        type: DataTypes.DECIMAL(15, 2),
        defaultValue: 0,
        allowNull: false,
        validate: {
          min: 0
        }
      },
      deadline: {
        type: DataTypes.DATE,
        allowNull: false
      },
      startDate: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
        allowNull: false
      },
      status: {
        type: DataTypes.ENUM('active', 'completed', 'cancelled'),
        defaultValue: 'active',
        allowNull: false
      },
      category: {
        type: DataTypes.STRING(100),
        allowNull: true
      },
      notes: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
      },
      updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        onUpdate: DataTypes.NOW
      }
    });

    // Create indexes for faster queries
    await queryInterface.addIndex('FinancialGoals', ['userId'], {
      name: 'idx_financial_goals_user_id'
    });
    
    await queryInterface.addIndex('FinancialGoals', ['status'], {
      name: 'idx_financial_goals_status'
    });
    
    await queryInterface.addIndex('FinancialGoals', ['deadline'], {
      name: 'idx_financial_goals_deadline'
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('FinancialGoals');
  }
};