interface Sessao {
  conta: string;
  senha: string;
  autenticadoEm: string;
}

const CHAVE_SESSAO = "minha_chave_sessao";

export default function criarSessao(conta: string, senha: string) {
  const sessao: Sessao = {
    conta,
    senha,
    autenticadoEm: new Date().toISOString(),
  };

  localStorage.setItem(CHAVE_SESSAO, JSON.stringify(sessao));
}

export function verificarSessao(): Sessao | null {
  if (typeof window === "undefined") {
    return null;
  }

  const dados = localStorage.getItem(CHAVE_SESSAO);

  if (!dados) {
    return null;
  }

  try {
    return JSON.parse(dados) as Sessao;
  } catch {
    localStorage.removeItem(CHAVE_SESSAO);
    return null;
  }
}

export function encerrarSessao() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(CHAVE_SESSAO);
  }
}