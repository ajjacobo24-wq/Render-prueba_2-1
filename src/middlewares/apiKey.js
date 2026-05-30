require('dotenv').config();

const validarApiKey = (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  if (!apiKey || apiKey !== process.env.API_KEY) {
    return res.status(401).json({ error: 'API Key inválida o ausente' });
  }
  next();
};

module.exports = validarApiKey;
