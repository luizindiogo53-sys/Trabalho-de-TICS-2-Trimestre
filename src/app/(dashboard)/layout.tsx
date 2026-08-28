"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import AuthGuard from "../../components/AuthGuard";
import { encerrarSessao } from "../../lib/session";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const pathname = usePathname();

  function sair() {
    encerrarSessao();
    router.replace("/");
  }

  const linkClass = (rota: string) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      pathname === rota
        ? "bg-blue-600 text-white"
        : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
    }`;

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-100">

        <header className="border-b bg-white shadow-sm">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 lg:flex-row lg:items-center lg:justify-between">

            <Link
              href="/extrato"
              className="flex items-center gap-3"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 font-bold text-white">
                LB
              </div>

              <div>
                <h1 className="font-bold text-gray-800">
                  LuiBank
                </h1>

                <p className="text-xs text-gray-500">
                  Área do cliente
                </p>
              </div>
            </Link>

            <nav className="flex flex-wrap items-center gap-1">
              <Link
                href="/extrato"
                className={linkClass("/extrato")}
              >
                Home
              </Link>

              <Link
                href="/clientes"
                className={linkClass("/clientes")}
              >
                Clientes
              </Link>

              <Link
                href="/pix"
                className={linkClass("/pix")}
              >
                Transferência
              </Link>

              <Link
                href="/historico"
                className={linkClass("/historico")}
              >
                Histórico
              </Link>

              <Link
                href="/equipe"
                className={linkClass("/equipe")}
              >
                Equipe
              </Link>

              <button
                onClick={sair}
                className="ml-1 rounded-lg bg-red-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
              >
                Sair
              </button>
            </nav>

          </div>
        </header>

        <main className="w-full px-4 py-6 sm:px-6 sm:py-8">
          <div className="mx-auto w-full max-w-5xl">
            {children}
          </div>
        </main>

      </div>
    </AuthGuard>
  );
}