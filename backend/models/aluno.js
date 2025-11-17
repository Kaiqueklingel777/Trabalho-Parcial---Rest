const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  return sequelize.define('Aluno', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nome: { type: DataTypes.STRING, allowNull: false },
    matricula: { type: DataTypes.STRING, allowNull: true }
  }, { tableName: 'alunos', timestamps: true });
};
