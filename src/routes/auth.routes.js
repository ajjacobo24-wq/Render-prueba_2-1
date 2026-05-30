const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
require('dotenv').config();

const USUARIO = { id: 1, username: 'admin', password: '1234' };

router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username !== USUARIO.username || password !== USUARIO.password) {
    return res.status(401).json({ error: 'Credenciales inválidas' });
  }

  const token = jwt.sign(
    { id: USUARIO.id, username: USUARIO.username },
    process.env.JWT_SECRET,
    { expiresIn: '2h' }
  );

  res.json({ token });
});

module.exports = router;
