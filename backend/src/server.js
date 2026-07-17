const express = require('express');
const cors = require('cors');
require('dotenv').config();

// 1. IMPORTANTE: Importando a função de conexão que criamos no outro arquivo
const connectDatabase = require('./database/db');

const app = express();

app.use(cors());
app.use(express.json());

// 2. IMPORTANTE: Chamando a função para ligar o banco de dados
connectDatabase();

// Rota de teste
app.get('/', (request, response) => {
  return response.json({ message: "Bem-vindo à API do Pet Shop Mania! 🐾" });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando com sucesso na porta ${PORT}`);
});