"use client";

import { FormEvent, useState } from "react";

export default function PixPage() {
  const [chave, setChave] = useState("");
  const [valor, setValor] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [sucesso, setSucesso] = useState(false);

  function enviarPix(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMensagem("");

    if (!chave.trim() || !valor.trim()) {
      setSucesso(false);
      setMensagem("Preencha todos os campos para continuar.");
      return;
    }

    const valorNumerico = Number(valor.replace(",", "."));

    if (Number.isNaN(valorNumerico) || valorNumerico <= 0) {
      setSucesso(false);
      setMensagem("Digite um valor válido para a transferência.");
      return;
    }

    const transferencia = {
      chave,
      valor: valorNumerico,
      data: new Date().toLocaleString("pt-BR"),
      tipo: "PIX",
      status: "Concluída",
    };

    const historicoAtual = localStorage.getItem("historico_transferencias");

    const historico = historicoAtual
      ? JSON.parse(historicoAtual)
      : [];

    historico.push(transferencia);

    localStorage.setItem(
      "historico_transferencias",
      JSON.stringify(historico)
    );

    setSucesso(true);
    setMensagem("Transferência PIX realizada com sucesso!");

    setChave("");
    setValor("");
  }

  return (
    <section className="w-full">

      <div className="mx-auto max-w-3xl">

        <div className="mb-8 text-center">
          <p className="text-sm font-semibold text-blue-600">
            LuiBank
          </p>

          <h1 className="mt-1 text-3xl font-bold text-gray-800">
            Transferência PIX
          </h1>

          <p className="mt-2 text-gray-500">
            Envie dinheiro utilizando uma chave PIX.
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

          <form onSubmit={enviarPix} className="space-y-6">

            <div>
              <label
                htmlFor="chave"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Chave PIX
              </label>

              <input
                id="chave"
                name="chave"
                type="text"
                value={chave}
                onChange={(event) => setChave(event.target.value)}
                placeholder="Digite a chave PIX"
                className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="valor"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Valor da transferência
              </label>

              <div className="flex overflow-hidden rounded-xl border-2 border-gray-200 bg-gray-50 focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">

                <span className="flex items-center border-r-2 border-gray-200 px-4 font-semibold text-gray-500">
                  R$
                </span>

                <input
                  id="valor"
                  name="valor"
                  type="number"
                  min="0"
                  step="0.01"
                  value={valor}
                  onChange={(event) => setValor(event.target.value)}
                  placeholder="0,00"
                  className="w-full bg-transparent px-4 py-3 text-gray-800 outline-none"
                />

              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">

              <button
                type="reset"
                onClick={() => {
                  setChave("");
                  setValor("");
                  setMensagem("");
                  setSucesso(false);
                }}
                className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3 font-semibold text-gray-700 transition hover:bg-gray-100 sm:w-1/2"
              >
                Limpar
              </button>

              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700 hover:shadow-lg sm:w-1/2"
              >
                Confirmar PIX
              </button>

            </div>

          </form>

        </div>

      </div>

    </section>
  );
}