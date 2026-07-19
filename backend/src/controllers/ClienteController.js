const Cliente = require('../models/Cliente'); // Importando o molde do Cliente

module.exports = {
  // Rota de Cadastro de Cliente (POST)
  async createCliente(request, response) {
    try {
      const { name, phone, email, cpf } = request.body;

      // O Mongoose vai tentar criar o cliente. Se o e-mail já existir, ele vai direto para o catch!
      const newCliente = await Cliente.create({
        name,
        phone,
        email,
        cpf
      });

      return response.status(201).json(newCliente);
    } catch (error) {
      // Tratamento especial para o erro de e-mail duplicado (código 11000 do MongoDB)
      if (error.code === 11000) {
        return response.status(400).json({ error: "Este e-mail já está cadastrado no sistema. 🛑" });
      }
      return response.status(400).json({ error: "Não foi possível cadastrar o cliente." });
    }
  },

  // Rota de Listagem de Clientes (GET)
  async listClientes(request, response) {
    try {
      const clientes = await Cliente.find();
      return response.json(clientes);
    } catch (error) {
      return response.status(500).json({ error: "Erro ao buscar os clientes." });
    }
  }
};

