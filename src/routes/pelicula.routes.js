const express = require('express');
const router = express.Router();
const svc = require('../services/pelicula.service');
const validarToken = require('../middlewares/validarToken');

router.use(validarToken);

router.get('/', async (req, res) => {
  const data = await svc.getAll();
  res.json(data);
});

router.get('/:id', async (req, res) => {
  const data = await svc.getById(req.params.id);
  if (!data) return res.status(404).json({ error: 'No encontrada' });
  res.json(data);
});

router.post('/', async (req, res) => {
  const data = await svc.create(req.body);
  res.status(201).json(data);
});

router.put('/:id', async (req, res) => {
  const data = await svc.update(req.params.id, req.body);
  if (!data) return res.status(404).json({ error: 'No encontrada' });
  res.json(data);
});

router.delete('/:id', async (req, res) => {
  const ok = await svc.remove(req.params.id);
  if (!ok) return res.status(404).json({ error: 'No encontrada' });
  res.json({ message: 'Eliminada correctamente' });
});

module.exports = router;
