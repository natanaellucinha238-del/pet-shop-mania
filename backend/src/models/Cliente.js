const mongoose = require('mongoose');

// Definindo o "molde" do Cliente (Tutor)
const ClienteSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // Nome do cliente é obrigatório
  },
  phone: {
    type: String,
    required: true, // Telefone para contato é obrigatório
  },
  email: {
    type: String,
    required: true,
    unique: true,   // Garante que não existam dois clientes com o mesmo e-mail!
    lowercase: true, // Salva o e-mail sempre em letras minúsculas
  },
  cpf: {
    type: String,
    required: false, // Opcional, caso queira guardar para emissão de nota fiscal
  }
}, { 
  timestamps: true // Cria automaticamente os campos "createdAt" e "updatedAt"
});

// Exportando o modelo de Cliente
module.exports = mongoose.model('Cliente', ClienteSchema);
