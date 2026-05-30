require('dotenv').config();
const express = require('express');
const sequelize = require('./src/database');
const logger = require('./src/middlewares/logger');
const validarApiKey = require('./src/middlewares/apiKey');
const peliculaRoutes = require('./src/routes/pelicula.routes');
const authRoutes = require('./src/routes/auth.routes');

const app = express();

app.use(express.json());
app.use(logger);

app.use('/auth', authRoutes);

app.use('/peliculas', validarApiKey, peliculaRoutes);

const PORT = process.env.PORT || 3000;

sequelize.sync({ alter: true }).then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
});
