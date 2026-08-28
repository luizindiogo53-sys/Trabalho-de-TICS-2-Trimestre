export default function ExtratoPage() {
  return (
    <section>
      <div className="mb-8">
        <p className="text-sm font-medium text-blue-600">
          Visão geral
        </p>

        <h2 className="mt-1 text-3xl font-bold text-gray-800">
          Olá, seja bem-vindo!
        </h2>

        <p className="mt-2 text-gray-500">
          Confira um resumo da sua conta bancária.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div className="rounded-2xl bg-blue-600 p-6 text-white shadow-md">
          <p className="text-sm text-blue-100">
            Saldo disponível
          </p>

          <h3 className="mt-3 text-3xl font-bold">
            R$ 1.000,00
          </h3>

          <p className="mt-4 text-sm text-blue-100">
            Conta corrente
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">
            Entradas
          </p>

          <h3 className="mt-3 text-2xl font-bold text-green-600">
            R$ 500,00
          </h3>

          <p className="mt-2 text-sm text-gray-400">
            Este mês
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">
            Saídas
          </p>

          <h3 className="mt-3 text-2xl font-bold text-red-500">
            R$ 150,00
          </h3>

          <p className="mt-2 text-sm text-gray-400">
            Este mês
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
        <div className="mb-5">
          <h3 className="text-xl font-bold text-gray-800">
            Movimentações recentes
          </h3>

          <p className="text-sm text-gray-500">
            Resumo das últimas movimentações da conta.
          </p>
        </div>

        <div className="divide-y">
          <div className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold text-gray-800">
                Depósito
              </p>

              <p className="text-sm text-gray-500">
                Hoje
              </p>
            </div>

            <p className="font-bold text-green-600">
              + R$ 500,00
            </p>
          </div>

          <div className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold text-gray-800">
                Pix enviado
              </p>

              <p className="text-sm text-gray-500">
                Ontem
              </p>
            </div>

            <p className="font-bold text-red-500">
              - R$ 100,00
            </p>
          </div>

          <div className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold text-gray-800">
                Compra
              </p>

              <p className="text-sm text-gray-500">
                24/08/2026
              </p>
            </div>

            <p className="font-bold text-red-500">
              - R$ 50,00
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}