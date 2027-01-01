const mongoose = require('mongoose');

async function connectDatabase() {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error('A variavel MONGO_URI nao foi definida.');
  }

  console.log('Estabelecendo conexao com o MongoDB...');

  await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 5000,
  });

  console.log('MongoDB conectado com sucesso!');
}

module.exports = connectDatabase;
