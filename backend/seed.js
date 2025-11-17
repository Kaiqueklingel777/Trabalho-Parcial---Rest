const { sequelize, Aluno, Curso, Disciplina, Profissional, Usuario } = require('./models');

async function seed() {
  await sequelize.sync({ force: true });

  await Aluno.bulkCreate([
    { nome: 'Carlos Mendes', matricula: '2023A001' },
    { nome: 'Beatriz Costa', matricula: '2023A002' }
  ]);

  await Curso.bulkCreate([
    { nome: 'Nutrição', duracao_meses: 24 },
    { nome: 'Educação Física', duracao_meses: 18 }
  ]);

  await Disciplina.bulkCreate([
    { nome: 'Anatomia', carga_horaria: 60 },
    { nome: 'Nutrição Esportiva', carga_horaria: 45 }
  ]);

  await Profissional.bulkCreate([
    { nome: 'Ana Pereira', email: 'ana.pereira@example.com', tipo: 'Nutricionista' },
    { nome: 'Rafael Alves', email: 'rafael.alves@example.com', tipo: 'Personal Trainer' }
  ]);

  await Usuario.bulkCreate([
    { nome: 'João Silva', email: 'joao.silva@example.com' },
    { nome: 'Mariana Lima', email: 'mariana.lima@example.com' }
  ]);

  console.log('Seed completo');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
