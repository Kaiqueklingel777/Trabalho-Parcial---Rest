const express = require('express');
const bodyParser = require('body-parser');
const { sequelize } = require('./models');

const alunosRouter = require('./routes/alunos');
const cursosRouter = require('./routes/cursos');
const disciplinasRouter = require('./routes/disciplinas');
const profissionaisRouter = require('./routes/profissionais');
const usuariosRouter = require('./routes/usuarios');

const app = express();
app.use(bodyParser.json());

app.use('/alunos', alunosRouter);
app.use('/cursos', cursosRouter);
app.use('/disciplinas', disciplinasRouter);
app.use('/profissionais', profissionaisRouter);
app.use('/usuarios', usuariosRouter);

app.get('/', (req, res) => res.json({ message: 'Innovative REST API - Trabalho 6 (completo)' }));

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await sequelize.sync();
    app.listen(PORT, () => console.log(`Server rodando em http://localhost:${PORT}`));
  } catch (err) {
    console.error('Erro ao iniciar servidor', err);
  }
}

start();
