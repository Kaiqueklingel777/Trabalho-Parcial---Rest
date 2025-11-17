const { Sequelize } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '..', 'database.sqlite'),
  logging: false
});

const Aluno = require('./aluno')(sequelize);
const Curso = require('./curso')(sequelize);
const Disciplina = require('./disciplina')(sequelize);
const Profissional = require('./profissional')(sequelize);
const Usuario = require('./usuario')(sequelize);

module.exports = {
  sequelize,
  Aluno,
  Curso,
  Disciplina,
  Profissional,
  Usuario
};
