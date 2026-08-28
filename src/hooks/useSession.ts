import { useEffect, useState } from "react";

export function useSession() {
  const [logado, setLogado] = useState(false);

  useEffect(() => {
    const sessao = sessionStorage.getItem("logado");
    setLogado(sessao === "true");
  }, []);

  return logado;
}