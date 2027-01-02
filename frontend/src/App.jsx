import React, { useState, useEffect } from 'react';

// 🌐 URL Oficial do seu Backend no Render (Sem a barra / no final)
const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [agendamentos, setAgendamentos] = useState([]);
  const [pets, setPets] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [carregando, setCarregando] = useState(true);

  // Estados dos Formulários
  const [cliName, setCliName] = useState('');
  const [cliEmail, setCliEmail] = useState('');
  const [cliPhone, setCliPhone] = useState('');
  const [cliCpf, setCliCpf] = useState('');

  const [petName, setPetName] = useState('');
  const [petSpecies, setPetSpecies] = useState('');
  const [petBreed, setPetBreed] = useState('');
  const [petAge, setPetAge] = useState('');
  const [petOwner, setPetOwner] = useState('');

  const [formPet, setFormPet] = useState('');
  const [formService, setFormService] = useState('');
  const [formDate, setFormDate] = useState('');
  const [formPrice, setFormPrice] = useState('');

  // Buscas na API real na Nuvem
  const buscarAgendamentos = async () => {
    const res = await fetch(`${API_URL}/agendamentos`);
    setAgendamentos(await res.json());
  };

  const buscarPets = async () => {
    const res = await fetch(`${API_URL}/pets`);
    setPets(await res.json());
  };

  const buscarClientes = async () => {
    const res = await fetch(`${API_URL}/clientes`);
    setClientes(await res.json());
  };

  useEffect(() => {
    const carregarTudo = async () => {
      setCarregando(true);
      await Promise.all([buscarAgendamentos(), buscarPets(), buscarClientes()]);
      setCarregando(false);
    };
    carregarTudo();
  }, []);

  const cadastrarCliente = async (e) => {
    e.preventDefault();
    if (!cliName || !cliEmail || !cliPhone || !cliCpf) return alert('Preencha tudo!');
    const res = await fetch(`${API_URL}/clientes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: cliName, email: cliEmail, phone: cliPhone, cpf: cliCpf }),
    });
    if (res.ok) {
      setCliName('');
      setCliEmail('');
      setCliPhone('');
      setCliCpf('');
      buscarClientes();
      alert('Cliente salvo com sucesso! 🎉');
    }
  };

  const cadastrarPet = async (e) => {
    e.preventDefault();
    if (!petName || !petSpecies || !petBreed || !petAge || !petOwner)
      return alert('Preencha tudo!');
    const res = await fetch(`${API_URL}/pets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: petName,
        species: petSpecies,
        breed: petBreed,
        age: Number(petAge),
        owner: petOwner,
      }),
    });
    if (res.ok) {
      setPetName('');
      setPetSpecies('');
      setPetBreed('');
      setPetAge('');
      setPetOwner('');
      buscarPets();
      alert('Pet salvo com sucesso! 🐶');
    }
  };

  const criarAgendamento = async (e) => {
    e.preventDefault();
    if (!formPet || !formService || !formDate || !formPrice) return alert('Preencha tudo!');
    const res = await fetch(`${API_URL}/agendamentos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        pet: formPet,
        service: formService,
        date: formDate,
        price: Number(formPrice),
      }),
    });
    if (res.ok) {
      setFormService('');
      setFormDate('');
      setFormPrice('');
      setFormPet('');
      buscarAgendamentos();
    }
  };

  const alterarStatus = async (id) => {
    const res = await fetch(`${API_URL}/agendamentos/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'Finalizado' }),
    });
    if (res.ok) buscarAgendamentos();
  };

  return (
    <div className="min-h-screen bg-[#F4F6F9] font-sans text-gray-800 antialiased">
      {/* HEADER SUPERIOR INSPIRADO NA PETZ */}
      <header className="bg-[#002C6C] shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-[#FFD000] p-2.5 rounded-2xl shadow-inner flex items-center justify-center transform rotate-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="#002C6C"
                className="w-7 h-7"
              >
                <path d="M12 2c5.522 0 10 4.477 10 10s-4.478 10-10 10S2 17.523 2 12 6.478 2 12 2zm1 6a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm-3.5 2a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm6.5 4a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm-9.5 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm5.5 4c3.033 0 5.5-2.015 5.5-4.5h-11c0 2.485 2.467 4.5 5.5 4.5z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-1">
                Pet Shop <span className="text-[#FFD000]">Mania</span>
              </h1>
              <span className="text-xs font-semibold text-blue-200 tracking-wider uppercase block">
                Centro de Estética & Cuidado
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-[#001F52] px-4 py-2 rounded-full border border-blue-900 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-xs font-bold text-blue-100 uppercase tracking-widest">
              Servidor em Nuvem ativo
            </span>
          </div>
        </div>
      </header>

      <div className="bg-[#FFD000] text-[#002C6C] font-bold text-center py-2 text-sm px-4 shadow-sm">
        ✨ Tudo que o pet precisa em um só lugar. Gerenciamento unificado da Geração P! ✨
      </div>

      <div className="max-w-6xl mx-auto p-4 md:p-8">
        {/* SEÇÃO DE FORMULÁRIOS DE BASE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Card Cliente */}
          <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition duration-300">
            <div className="flex items-center gap-2 mb-4">
              <span className="p-2 bg-blue-50 text-[#002C6C] rounded-xl font-bold">👤</span>
              <h3 className="text-lg font-extrabold text-[#002C6C]">Novo Cliente (Tutor)</h3>
            </div>
            <form onSubmit={cadastrarCliente} className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Nome do Tutor"
                value={cliName}
                onChange={(e) => setCliName(e.target.value)}
                className="p-3 text-sm bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:ring-2 focus:ring-[#FFD000] focus:border-[#002C6C] focus:outline-none transition"
              />
              <input
                type="email"
                placeholder="E-mail (Único)"
                value={cliEmail}
                onChange={(e) => setCliEmail(e.target.value)}
                className="p-3 text-sm bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:ring-2 focus:ring-[#FFD000] focus:border-[#002C6C] focus:outline-none transition"
              />
              <input
                type="text"
                placeholder="Telefone"
                value={cliPhone}
                onChange={(e) => setCliPhone(e.target.value)}
                className="p-3 text-sm bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:ring-2 focus:ring-[#FFD000] focus:border-[#002C6C] focus:outline-none transition"
              />
              <input
                type="text"
                placeholder="CPF"
                value={cliCpf}
                onChange={(e) => setCliCpf(e.target.value)}
                className="p-3 text-sm bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:ring-2 focus:ring-[#FFD000] focus:border-[#002C6C] focus:outline-none transition"
              />
              <button
                type="submit"
                className="col-span-2 bg-[#002C6C] hover:bg-[#001F52] text-white font-extrabold py-3 rounded-xl text-sm transition shadow-sm hover:translate-y-[-1px] active:translate-y-0"
              >
                Salvar Cliente
              </button>
            </form>
          </section>

          {/* Card Pet */}
          <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition duration-300">
            <div className="flex items-center gap-2 mb-4">
              <span className="p-2 bg-yellow-50 text-[#e67e22] rounded-xl font-bold">🐶</span>
              <h3 className="text-lg font-extrabold text-[#002C6C]">Novo Pet</h3>
            </div>
            <form onSubmit={cadastrarPet} className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Nome do Pet"
                value={petName}
                onChange={(e) => setPetName(e.target.value)}
                className="p-3 text-sm bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:ring-2 focus:ring-[#FFD000] focus:border-[#002C6C] focus:outline-none transition"
              />
              <input
                type="text"
                placeholder="Espécie (Ex: Cão)"
                value={petSpecies}
                onChange={(e) => setPetSpecies(e.target.value)}
                className="p-3 text-sm bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:ring-2 focus:ring-[#FFD000] focus:border-[#002C6C] focus:outline-none transition"
              />
              <input
                type="text"
                placeholder="Raça"
                value={petBreed}
                onChange={(e) => setPetBreed(e.target.value)}
                className="p-3 text-sm bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:ring-2 focus:ring-[#FFD000] focus:border-[#002C6C] focus:outline-none transition"
              />
              <input
                type="number"
                placeholder="Idade"
                value={petAge}
                onChange={(e) => setPetAge(e.target.value)}
                className="p-3 text-sm bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:ring-2 focus:ring-[#FFD000] focus:border-[#002C6C] focus:outline-none transition"
              />
              <select
                value={petOwner}
                onChange={(e) => setPetOwner(e.target.value)}
                className="col-span-2 p-3 text-sm bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:ring-2 focus:ring-[#FFD000] focus:border-[#002C6C] focus:outline-none transition"
              >
                <option value="">-- Vincular a qual Tutor? --</option>
                {clientes.map((cli) => (
                  <option key={cli._id} value={cli._id}>
                    {cli.name}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="col-span-2 bg-[#FFD000] hover:bg-[#F2C400] text-[#002C6C] font-black py-3 rounded-xl text-sm transition shadow-sm hover:translate-y-[-1px] active:translate-y-0"
              >
                Salvar Pet
              </button>
            </form>
          </section>
        </div>

        {/* Formulário Agendamento */}
        <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="p-2 bg-green-50 rounded-xl">📅</span>
            <h3 className="text-lg font-extrabold text-[#002C6C]">Novo Agendamento</h3>
          </div>
          <form onSubmit={criarAgendamento} className="flex flex-col md:flex-row gap-4 items-end">
            <div className="w-full md:flex-1">
              <select
                value={formPet}
                onChange={(e) => setFormPet(e.target.value)}
                className="w-full p-3 text-sm bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:ring-2 focus:ring-[#FFD000] focus:border-[#002C6C] focus:outline-none transition"
              >
                <option value="">-- Selecione o Pet --</option>
                {pets.map((pet) => (
                  <option key={pet._id} value={pet._id}>
                    {pet.name} ({pet.species})
                  </option>
                ))}
              </select>
            </div>
            <input
              type="text"
              placeholder="Serviço"
              value={formService}
              onChange={(e) => setFormService(e.target.value)}
              className="w-full md:flex-1 p-3 text-sm bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:ring-2 focus:ring-[#FFD000] focus:border-[#002C6C] focus:outline-none transition"
            />
            <input
              type="datetime-local"
              value={formDate}
              onChange={(e) => setFormDate(e.target.value)}
              className="w-full md:w-auto p-3 text-sm bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:ring-2 focus:ring-[#FFD000] focus:border-[#002C6C] focus:outline-none text-gray-600 transition"
            />
            <input
              type="number"
              placeholder="Preço"
              value={formPrice}
              onChange={(e) => setFormPrice(e.target.value)}
              className="w-full md:w-28 p-3 text-sm bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:ring-2 focus:ring-[#FFD000] focus:border-[#002C6C] focus:outline-none transition"
            />
            <button
              type="submit"
              className="w-full md:w-auto bg-[#002C6C] hover:bg-[#001F52] text-white font-extrabold px-6 py-3 rounded-xl text-sm transition shadow-sm whitespace-nowrap"
            >
              Agendar Serviço
            </button>
          </form>
        </section>

        {/* Listagem da Agenda */}
        <main>
          <h2 className="text-2xl font-black text-[#002C6C] mb-6 flex items-center gap-2">
            📋 Serviços Agendados
          </h2>
          {carregando ? (
            <div className="text-center py-12 text-[#002C6C] font-bold animate-pulse">
              ⏳ Sincronizando dados com a nuvem...
            </div>
          ) : agendamentos.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border-2 border-dashed border-gray-200 text-gray-400 font-medium">
              📭 Nenhum serviço agendado para hoje.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {agendamentos.map((agenda) => (
                <div
                  key={agenda._id}
                  className="bg-white border-b-4 border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between relative overflow-hidden group"
                >
                  <div
                    className={`absolute top-0 left-0 bottom-0 w-1.5 ${agenda.status === 'Finalizado' ? 'bg-green-500' : 'bg-[#FFD000]'}`}
                  ></div>

                  <div className="pl-2">
                    <div className="flex justify-between items-center mb-4">
                      <span
                        className={`text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider ${agenda.status === 'Finalizado' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-800'}`}
                      >
                        {agenda.status}
                      </span>
                      <span className="text-xl font-black text-[#002C6C]">
                        R$ {agenda.price?.toFixed(2)}
                      </span>
                    </div>

                    <h4 className="text-xl font-extrabold text-[#002C6C] mb-1 group-hover:text-blue-700 transition">
                      {agenda.pet?.name || 'Pet oculto'}
                    </h4>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
                      {agenda.pet?.species} • {agenda.pet?.breed}
                    </p>

                    <div className="border-t border-gray-100 pt-4 space-y-2.5 text-sm text-gray-600">
                      <p>
                        📌 <strong className="text-[#002C6C]">Serviço:</strong> {agenda.service}
                      </p>
                      <p>
                        ⏰ <strong className="text-[#002C6C]">Horário:</strong>{' '}
                        {new Date(agenda.date).toLocaleDateString('pt-BR')} às{' '}
                        {new Date(agenda.date).toLocaleTimeString('pt-BR', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>

                      <div className="mt-3 bg-blue-50/50 border border-blue-50 p-3 rounded-xl text-xs text-slate-700 flex items-center gap-2">
                        <span className="text-base">👤</span>
                        <div>
                          <strong className="text-[#002C6C] block">Tutor Responsável</strong>
                          <span className="font-medium text-gray-600">
                            {agenda.pet?.owner?.name || 'Não informado'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {agenda.status === 'Agendado' && (
                    <button
                      onClick={() => alterarStatus(agenda._id)}
                      className="mt-5 ml-2 bg-[#002C6C] hover:bg-[#001F52] text-white font-extrabold py-2.5 rounded-xl text-sm transition shadow-sm"
                    >
                      Concluir Serviço ✓
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
