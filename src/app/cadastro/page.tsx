"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function CadastroPage() {
  const router = useRouter();

  const [mensagem, setMensagem] = useState("");
  const [tipoMensagem, setTipoMensagem] = useState<"erro" | "sucesso" | "">("");

  function cadastrar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMensagem("");
    setTipoMensagem("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const nome = String(formData.get("nome") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const cpf = String(formData.get("cpf") ?? "").trim();
    const senha = String(formData.get("senha") ?? "");

    if (!nome || !email || !cpf || !senha) {
      setMensagem("Preencha todos os campos para realizar o cadastro.");
      setTipoMensagem("erro");
      return;
    }

    if (
      nome.includes(" ") === false ||
      email.includes(" ") ||
      cpf.includes(" ") ||
      senha.includes(" ")
    ) {
      setMensagem("Verifique os dados informados e não utilize espaços indevidos.");
      setTipoMensagem("erro");
      return;
    }

    localStorage.setItem(
      "cadastro_luibank",
      JSON.stringify({
        nome,
        email,
        cpf,
        senha,
        cadastradoEm: new Date().toISOString(),
      })
    );

    setMensagem("Cadastro realizado com sucesso!");
    setTipoMensagem("sucesso");

    setTimeout(() => {
      router.push("/");
    }, 1200);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-600 to-blue-950 px-4 py-8">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-8">

        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-xl font-black text-white">
            LB
          </div>

          <h1 className="text-3xl font-black text-gray-800">
            Criar cadastro
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Faça seu cadastro no LuiBank.
          </p>
        </div>

        {mensagem && (
          <div
            className={`mb-6 flex gap-3 rounded-xl border px-4 py-3 text-sm font-medium ${
              tipoMensagem === "sucesso"
                ? "border-green-200 bg-green-50 text-green-700"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            <span className="font-bold">
              {tipoMensagem === "sucesso" ? "✓" : "!"}
            </span>

            <p>{mensagem}</p>
          </div>
        )}

        <form onSubmit={cadastrar} className="space-y-5">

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
              placeholder="Digite seu nome"
              className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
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
              placeholder="Digite seu e-mail"
              className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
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
              placeholder="Digite seu CPF"
              className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
          </div>

          <div>
            <label
              htmlFor="senha"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Senha
            </label>

            <input
              id="senha"
              name="senha"
              type="password"
              placeholder="Crie uma senha"
              className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">

            <button
              type="button"
              onClick={() => router.push("/")}
              className="rounded-xl border-2 border-gray-200 bg-white px-4 py-3 font-semibold text-gray-700 transition hover:bg-gray-100"
            >
              Voltar
            </button>

            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700"
            >
              Cadastrar
            </button>

          </div>

        </form>

        <div className="mt-8 border-t border-gray-100 pt-5 text-center">
          <p className="text-xs text-gray-400">
            LuiBank • Projeto acadêmico
          </p>
        </div>

      </div>
    </main>
  );
}