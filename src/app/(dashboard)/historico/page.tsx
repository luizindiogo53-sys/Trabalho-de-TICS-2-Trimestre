export default function HistoricoPage() {
  const transferencias = [
    {
      destinatario: "João Silva",
      valor: "R$ 100,00",
      data: "27/08/2026",
    },
    {
      destinatario: "Maria Santos",
      valor: "R$ 50,00",
      data: "26/08/2026",
    },
    {
      destinatario: "Pedro Oliveira",
      valor: "R$ 75,00",
      data: "25/08/2026",
    },
  ];

  return (
    <section>
      <div className="mb-8">
        <p className="text-sm font-medium text-blue-600">
          Movimentações
        </p>

        <h2 className="mt-1 text-3xl font-bold text-gray-800">
          Histórico
        </h2>

        <p className="mt-2 text-gray-500">
          Consulte as transferências realizadas.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <div className="border-b px-6 py-5">
          <h3 className="font-bold text-gray-800">
            Transferências recentes
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Dados fictícios para demonstração.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[550px]">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                  Destinatário
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                  Valor
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                  Data
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                  Status
                </th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {transferencias.map((transferencia, index) => (
                <tr
                  key={index}
                  className="transition hover:bg-gray-50"
                >
                  <td className="px-6 py-4 font-medium text-gray-800">
                    {transferencia.destinatario}
                  </td>

                  <td className="px-6 py-4 font-semibold text-red-500">
                    - {transferencia.valor}
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {transferencia.data}
                  </td>

                  <td className="px-6 py-4">
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                      Concluído
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}