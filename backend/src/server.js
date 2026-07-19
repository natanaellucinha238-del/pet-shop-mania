const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDatabase = require('./database/db');
const routes = require('./routes'); // 1. Importando as rotas novas

const app = express();

app.use(cors());
app.use(express.json());
app.use(routes); // 2. Avisando ao Express para usar as rotas

connectDatabase();

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando com sucesso na porta ${PORT}`);
});