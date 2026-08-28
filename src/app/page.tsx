"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import criarSessao, { verificarSessao } from "../lib/session";

export default function LoginPage() {
  const CONTA_FIXA = "2026";
  const SENHA_FIXA = "123";

  const router = useRouter();

  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const [tipoMensagem, setTipoMensagem] = useState<"erro" | "sucesso" | "">(
    ""
  );
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    const sessao = verificarSessao();

    if (sessao) {
      router.replace("/extrato");
    }
  }, [router]);

  function autenticar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMensagem("");
    setTipoMensagem("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const conta = String(formData.get("conta") ?? "").trim();
    const senha = String(formData.get("senha") ?? "");

    if (!conta || !senha) {
      setMensagem("Preencha todos os campos para continuar.");
      setTipoMensagem("erro");
      return;
    }

    if (conta.includes(" ") || senha.includes(" ")) {
      setMensagem("Não utilize espaços em branco nos dados de acesso.");
      setTipoMensagem("erro");
      return;
    }

    if (CONTA_FIXA !== conta || SENHA_FIXA !== senha) {
      setMensagem("Conta ou senha incorretas. Verifique seus dados.");
      setTipoMensagem("erro");
      return;
    }

    criarSessao(conta, senha);

    setMensagem("Login realizado com sucesso! Acessando sua conta...");
    setTipoMensagem("sucesso");
    setCarregando(true);

    setTimeout(() => {
      router.push("/extrato");
    }, 1000);
  }

  function cancelar() {
    setMensagem("");
    setTipoMensagem("");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-600 via-blue-700 to-blue-950 px-4 py-8">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-8">

        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-600 text-2xl font-black text-white shadow-lg">
            LB
          </div>

          <h1 className="text-4xl font-black tracking-tight text-gray-800">
            LuiBank
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Seu banco, simples e seguro.
          </p>
        </div>

        {mensagem && (
          <div
            className={`mb-5 flex items-start gap-3 rounded-xl border px-4 py-3 text-sm font-medium ${
              tipoMensagem === "sucesso"
                ? "border-green-200 bg-green-50 text-green-700"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            <span className="text-lg">
              {tipoMensagem === "sucesso" ? "✓" : "!"}
            </span>

            <p>{mensagem}</p>
          </div>
        )}

        <form onSubmit={autenticar}>

          <div className="mb-5">
            <label
              htmlFor="conta"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Número da conta
            </label>

            <input
              id="conta"
              name="conta"
              type="text"
              placeholder="Digite sua conta"
              disabled={carregando}
              className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>

          <div className="mb-3">
            <label
              htmlFor="senha"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Senha
            </label>

            <div className="flex overflow-hidden rounded-xl border-2 border-gray-200 bg-gray-50 focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">

              <input
                id="senha"
                name="senha"
                type={mostrarSenha ? "text" : "password"}
                placeholder="Digite sua senha"
                disabled={carregando}
                className="min-w-0 flex-1 bg-transparent px-4 py-3 text-gray-900 outline-none placeholder:text-gray-400 disabled:cursor-not-allowed"
              />

              <button
                type="button"
                onClick={() => setMostrarSenha(!mostrarSenha)}
                disabled={carregando}
                className="border-l-2 border-gray-200 px-4 text-sm font-semibold text-blue-600 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {mostrarSenha ? "Ocultar" : "Mostrar"}
              </button>

            </div>
          </div>

          <p className="mb-6 text-center text-xs text-gray-400">
            Não utilize espaços em branco nos dados de acesso.
          </p>

          <div className="grid grid-cols-2 gap-3">

            <button
              type="reset"
              onClick={cancelar}
              disabled={carregando}
              className="rounded-xl border-2 border-gray-200 bg-white px-4 py-3 font-semibold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={carregando}
              className="rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
            >
              {carregando ? "Entrando..." : "Entrar"}
            </button>

          </div>

          <button
            type="button"
            onClick={() => router.push("/cadastro")}
            disabled={carregando}
            className="mt-3 w-full rounded-xl border-2 border-blue-600 px-4 py-3 font-semibold text-blue-600 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Criar cadastro
          </button>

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