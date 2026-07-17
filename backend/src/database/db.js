require('dotenv').config();
const mongoose = require('mongoose');

// 💡 O TRUQUE DE MESTRE: Força o Node a usar o DNS do Google (8.8.8.8)
// Isso resolve o erro ECONNREFUSED que as operadoras de internet causam.
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

async function connectDatabase() {
  try {
    const mongoUri = process.env.MONGO_URI;

    if (!mongoUri) {
      throw new Error("A variável MONGO_URI não foi definida no arquivo .env");
    }

    console.log("⏳ Tentando estabelecer conexão com o MongoDB Atlas...");

    await mongoose.connect(mongoUri);
    console.log("🔋 Conectado ao MongoDB com sucesso!");
  } catch (error) {
    console.error("❌ Erro ao conectar ao MongoDB:", error.message);
    process.exit(1);
  }
}

module.exports = connectDatabase;
