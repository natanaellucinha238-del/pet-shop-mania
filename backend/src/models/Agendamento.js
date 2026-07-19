const mongoose = require('mongoose');

const AgendamentoSchema = new mongoose.Schema({
  pet: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Pet', // Conecta com o modelo de Pet
    required: true,
  },
  service: {
    type: String,
    required: true, // Ex: "Banho", "Tosa", "Consulta"
  },
  date: {
    type: Date,
    required: true, // Data e hora do agendamento
  },
  price: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['Agendado', 'Finalizado', 'Cancelado'],
    default: 'Agendado', // Todo agendamento nasce como 'Agendado'
  }
}, { 
  timestamps: true 
});

module.exports = mongoose.model('Agendamento', AgendamentoSchema);
