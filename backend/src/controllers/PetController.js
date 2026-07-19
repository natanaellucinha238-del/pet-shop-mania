const Pet = require('../models/Pet');

module.exports = {
  // Rota de Criação (POST) - Atualizada para o novo relacionamento
  async createPet(request, response) {
    try {
      // Trocamos ownerName por owner
      const { name, species, breed, age, owner } = request.body;
      
      const newPet = await Pet.create({ name, species, breed, age, owner });
      return response.status(201).json(newPet);
    } catch (error) {
      return response.status(400).json({ error: "Não foi possível cadastrar o pet. Verifique se o ID do dono está correto! 🐾" });
    }
  },

  // Rota de Listagem (GET)
  async listPets(request, response) {
    try {
      const pets = await Pet.find() .populate('owner'); // Popula os dados do dono do pet
      return response.json(pets);
    } catch (error) {
      return response.status(500).json({ error: "Erro ao buscar os pets." });
    }
  },

  // 🔄 Rota de Atualização (PUT)
  async updatePet(request, response) {
    try {
      const { id } = request.params;
      const updatedPet = await Pet.findByIdAndUpdate(id, request.body, { new: true });

      if (!updatedPet) {
        return response.status(404).json({ error: "Pet não encontrado." });
      }

      return response.json(updatedPet);
    } catch (error) {
      return response.status(400).json({ error: "Erro ao atualizar o pet." });
    }
  },

  // ❌ Rota de Deleção (DELETE)
  async deletePet(request, response) {
    try {
      const { id } = request.params;
      const deletedPet = await Pet.findByIdAndDelete(id);

      if (!deletedPet) {
        return response.status(404).json({ error: "Pet não encontrado." });
      }

      return response.json({ message: "Pet removido com sucesso do sistema! 🪶" });
    } catch (error) {
      return response.status(400).json({ error: "Erro ao deletar o pet." });
    }
  },

  // 🔍 Buscar um Pet Específico pelo ID (GET)
  async showPet(request, response) {
    try {
      const { id } = request.params;
      const pet = await Pet.findById(id).populate('owner');

      if (!pet) {
        return response.status(404).json({ error: "Pet não encontrado." });
      }

      return response.json(pet);
    } catch (error) {
      return response.status(400).json({ error: "ID do pet inválido." });
    }
  }
};

