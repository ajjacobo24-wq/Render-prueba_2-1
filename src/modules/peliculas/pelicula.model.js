const { DataTypes } = require('sequelize');
const sequelize = require('../../database');

const Pelicula = sequelize.define('Pelicula', {
  titulo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  director: {
    type: DataTypes.STRING,
    allowNull: false
  },
  anio: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  genero: {
    type: DataTypes.STRING
  },
  duracion: {
    type: DataTypes.INTEGER
  }
}, { tableName: 'peliculas', timestamps: true });

module.exports = Pelicula;
