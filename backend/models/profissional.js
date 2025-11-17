const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  return sequelize.define('Profissional', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nome: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false },
    tipo: { type: DataTypes.STRING, allowNull: false }
  }, { tableName: 'profissionais', timestamps: true });
};
