"use client";

import { FormEvent, useState } from "react";

export default function ClientesPage() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");

  const [mensagem, setMensagem] = useState("");
  const [sucesso, setSucesso] = useState(false);

  function cadastrarCliente(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMensagem("");

    if (!nome.trim() || !email.trim() || !cpf.trim()) {
      setSucesso(false);
      setMensagem("Preencha todos os campos para cadastrar o cliente.");
      return;
    }

    const cliente = {
      nome: nome.trim(),
      email: email.trim(),
      cpf: cpf.trim(),
      cadastradoEm: new Date().toLocaleString("pt-BR"),
    };

    const clientesSalvos = localStorage.getItem("clientes_luibank");

    const clientes = clientesSalvos
      ? JSON.parse(clientesSalvos)
      : [];

    clientes.push(cliente);

    localStorage.setItem(
      "clientes_luibank",
      JSON.stringify(clientes)
    );

    setSucesso(true);
    setMensagem("Cliente cadastrado com sucesso!");

    setNome("");
    setEmail("");
    setCpf("");
  }

  function limparFormulario() {
    setNome("");
    setEmail("");
    setCpf("");
    setMensagem("");
    setSucesso(false);
  }

  return (
    <section className="w-full">

      <div className="mx-auto max-w-3xl">

        <div className="mb-8 text-center">
          <p className="text-sm font-semibold text-blue-600">
            LuiBank
          </p>

          <h1 className="mt-1 text-3xl font-bold text-gray-800">
            Cadastro de Clientes
          </h1>

          <p className="mt-2 text-gray-500">
            Cadastre e organize os clientes do banco.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">

          {mensagem && (
            <div
              className={`mb-6 rounded-xl border px-4 py-3 text-sm font-medium ${
                sucesso
                  ? "border-green-200 bg-green-50 text-green-700"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold">
                  {sucesso ? "✓" : "!"}
                </span>

                <span>{mensagem}</span>
              </div>
            </div>
          )}

          <form
            onSubmit={cadastrarCliente}
            className="space-y-6"
          >

            <div>
              <label
                htmlFor="nome"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Nome completo
              </label>

              <input
                id="nome"
                name="nome"
                type="text"
                value={nome}
                onChange={(event) => setNome(event.target.value)}
                placeholder="Digite o nome completo"
                className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                E-mail
              </label>

              <input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="cliente@email.com"
                className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="cpf"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                CPF
              </label>

              <input
                id="cpf"
                name="cpf"
                type="text"
                value={cpf}
                onChange={(event) => setCpf(event.target.value)}
                placeholder="000.000.000-00"
                maxLength={14}
                className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">

              <button
                type="button"
                onClick={limparFormulario}
                className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3 font-semibold text-gray-700 transition hover:bg-gray-100 sm:w-1/2"
              >
                Limpar
              </button>

              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700 hover:shadow-lg sm:w-1/2"
              >
                Cadastrar cliente
              </button>

            </div>

          </form>

        </div>

      </div>

    </section>
  );
}