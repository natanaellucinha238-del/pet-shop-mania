const { Router } = require('express');
const PetController = require('./controllers/PetController');
const ClienteController = require('./controllers/ClienteController');
const AgendamentoController = require('./controllers/AgendamentoController'); // Importa o novo controller

const routes = Router();

// 🐾 Rotas dos Pets
routes.post('/pets', PetController.createPet);
routes.get('/pets', PetController.listPets);
routes.get('/pets/:id', PetController.showPet);
routes.put('/pets/:id', PetController.updatePet);
routes.delete('/pets/:id', PetController.deletePet);

// 🧑 Rotas dos Clientes
routes.post('/clientes', ClienteController.createCliente);
routes.get('/clientes', ClienteController.listClientes);

// 📅 Rotas de Agendamentos
routes.post('/agendamentos', AgendamentoController.createAgendamento);
routes.get('/agendamentos', AgendamentoController.listAgendamentos);
routes.patch('/agendamentos/:id/status', AgendamentoController.updateStatus);
module.exports = routes;



