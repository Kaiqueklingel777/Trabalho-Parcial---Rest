const express = require('express');
const router = express.Router();
const {Profissional} = require('../models').Profissional;

// GET /profissionais -> lista todos
router.get('/', async (req, res) => {
  try {
    const lista = await Profissional.findAll({ order: [['id','ASC']] });
    res.json(lista);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar profissionais' });
  }
});

// POST /profissionais -> cria novo
router.post('/', async (req, res) => {
  try {
    const payload = req.body;
    // basic validation: require 'nome' for all entities
    if (!payload || !payload.nome) {
      return res.status(400).json({ error: 'Campo nome é obrigatório' });
    }
    const novo = await Profissional.create(payload);
    res.status(201).json(novo);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar profissionais' });
  }
});

module.exports = router;
