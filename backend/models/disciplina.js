const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  return sequelize.define('Disciplina', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nome: { type: DataTypes.STRING, allowNull: false },
    carga_horaria: { type: DataTypes.INTEGER, allowNull: true }
  }, { tableName: 'disciplinas', timestamps: true });
};
