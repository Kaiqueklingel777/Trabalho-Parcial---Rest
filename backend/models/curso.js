const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  return sequelize.define('Curso', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nome: { type: DataTypes.STRING, allowNull: false },
    duracao_meses: { type: DataTypes.INTEGER, allowNull: true }
  }, { tableName: 'cursos', timestamps: true });
};
