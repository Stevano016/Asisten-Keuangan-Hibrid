// Model untuk menyimpan konfigurasi integrasi WhatsApp
const { DataTypes } = require('sequelize');
const db = require('../../config/db');

const WhatsAppIntegration = db.define('WhatsAppIntegration', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE'
  },
  phoneNumber: {
    type: DataTypes.STRING(20),
    allowNull: false,
    unique: true,
    validate: {
      notEmpty: true
    }
  },
  sessionId: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  isConnected: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  lastConnected: {
    type: DataTypes.DATE,
    allowNull: true
  },
  lastDisconnected: {
    type: DataTypes.DATE,
    allowNull: true
  },
  qrCode: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  connectionStatus: {
    type: DataTypes.ENUM('disconnected', 'connecting', 'connected', 'error'),
    defaultValue: 'disconnected'
  },
  errorMessage: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'whatsapp_integrations',
  timestamps: true
});

module.exports = WhatsAppIntegration;