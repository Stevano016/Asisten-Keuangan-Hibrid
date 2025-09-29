module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('whatsapp_integrations', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      phoneNumber: {
        type: Sequelize.STRING(20),
        allowNull: false,
        unique: true
      },
      sessionId: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      isConnected: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      lastConnected: {
        type: Sequelize.DATE,
        allowNull: true
      },
      lastDisconnected: {
        type: Sequelize.DATE,
        allowNull: true
      },
      qrCode: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      connectionStatus: {
        type: Sequelize.ENUM('disconnected', 'connecting', 'connected', 'error'),
        defaultValue: 'disconnected'
      },
      errorMessage: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      createdAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      },
      updatedAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      }
    });

    // Menambahkan indeks untuk kolom yang sering dicari
    await queryInterface.addIndex('whatsapp_integrations', ['userId']);
    await queryInterface.addIndex('whatsapp_integrations', ['phoneNumber']);
    await queryInterface.addIndex('whatsapp_integrations', ['connectionStatus']);
    await queryInterface.addIndex('whatsapp_integrations', ['isConnected']);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('whatsapp_integrations');
  }
};