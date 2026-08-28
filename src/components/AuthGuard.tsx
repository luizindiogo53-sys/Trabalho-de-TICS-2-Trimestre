"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { verificarSessao } from "../lib/session";

export default function AuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const sessao = verificarSessao();

    if (!sessao) {
      router.replace("/");
      return;
    }

    setCarregando(false);
  }, [router]);

  if (carregando) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="rounded-xl bg-white px-8 py-6 text-center shadow-md">
          <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
          <p className="text-sm text-gray-600">
            Verificando sessão...
          </p>
        </div>
      </main>
    );
  }

  return <>{children}</>;
}