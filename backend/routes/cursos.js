const express = require('express');
const router = express.Router();
const {Curso} = require('../models').Curso;

// GET /cursos -> lista todos
router.get('/', async (req, res) => {
  try {
    const lista = await Curso.findAll({ order: [['id','ASC']] });
    res.json(lista);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar cursos' });
  }
});

// POST /cursos -> cria novo
router.post('/', async (req, res) => {
  try {
    const payload = req.body;
    // basic validation: require 'nome' for all entities
    if (!payload || !payload.nome) {
      return res.status(400).json({ error: 'Campo nome é obrigatório' });
    }
    const novo = await Curso.create(payload);
    res.status(201).json(novo);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar cursos' });
  }
});

module.exports = router;
