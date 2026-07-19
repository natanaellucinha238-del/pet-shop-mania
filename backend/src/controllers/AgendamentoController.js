const Agendamento = require('../models/Agendamento');

module.exports = {
  // Criar Agendamento (POST)
  async createAgendamento(request, response) {
    try {
      const { pet, service, date, price } = request.body;
      const newAgendamento = await Agendamento.create({ pet, service, date, price });
      return response.status(201).json(newAgendamento);
    } catch (error) {
      return response.status(400).json({ error: "Não foi possível criar o agendamento." });
    }
  },

  // Listar Agendamentos (GET) com Super Populate
  async listAgendamentos(request, response) {
    try {
      // Puxa o pet e, DE DENTRO do pet, puxa o dono (owner)
      const agendamentos = await Agendamento.find().populate({
        path: 'pet',
        populate: { path: 'owner' }
      });
      return response.json(agendamentos);
    } catch (error) {
      return response.status(500).json({ error: "Erro ao buscar agendamentos." });
    }
  },
  // 🔄 NOVA: Atualizar apenas o Status do Agendamento (PATCH)
  async updateStatus(request, response) {
    try {
      const { id } = request.params;
      const { status } = request.body; // Recebe o novo status ('Finalizado' ou 'Cancelado')

      // Validação: Garante que o usuário só envie um dos três status permitidos no Model
      if (!['Agendado', 'Finalizado', 'Cancelado'].includes(status)) {
        return response.status(400).json({ error: "Status inválido. Use: 'Agendado', 'Finalizado' ou 'Cancelado'." });
      }

      // Atualiza o status e já traz o combo de dados populados de volta
      const updatedAgendamento = await Agendamento.findByIdAndUpdate(
        id,
        { status },
        { new: true }
      ).populate({
        path: 'pet',
        populate: { path: 'owner' }
      });

      if (!updatedAgendamento) {
        return response.status(404).json({ error: "Agendamento não encontrado." });
      }

      return response.json(updatedAgendamento);
    } catch (error) {
      return response.status(400).json({ error: "Erro ao atualizar o status." });
    }
  }
};
