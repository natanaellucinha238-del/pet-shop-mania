const mongoose = require('mongoose');

const PetSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  species: {
    type: String,
    required: true,
  },
  breed: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
  // 🔗 MUDANÇA AQUI: Agora guardamos a conexão com o Cliente
  owner: {
    type: mongoose.Schema.Types.ObjectId, // Salva o ID longo do MongoDB
    ref: 'Cliente',                       // Diz que esse ID pertence à tabela de Clientes
    required: true,                       // Nenhum pet pode ser cadastrado sem um dono real
  }
}, { 
  timestamps: true 
});

module.exports = mongoose.model('Pet', PetSchema);
