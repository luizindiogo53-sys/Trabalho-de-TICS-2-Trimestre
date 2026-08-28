export default function EquipePage() {
  return (
    <section>
      <div className="mb-8 text-center">
        <p className="text-sm font-medium text-blue-600">
          Projeto escolar
        </p>

        <h2 className="mt-1 text-3xl font-bold text-gray-800">
          Equipe
        </h2>

        <p className="mt-2 text-gray-500">
          Integrantes responsáveis pelo desenvolvimento da aplicação.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">

        <div className="rounded-2xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <div className="mx-auto h-32 w-32 overflow-hidden rounded-full border-4 border-blue-100">
            <div className="flex h-full w-full items-center justify-center bg-blue-600 text-4xl font-bold text-white">
              LD
            </div>
          </div>

          <h3 className="mt-5 text-xl font-bold text-gray-800">
            Luís Diogo
          </h3>

          <p className="mt-1 text-gray-500">
            Integrante da equipe
          </p>
        </div>

        <div className="rounded-2xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <div className="mx-auto h-32 w-32 overflow-hidden rounded-full border-4 border-blue-100">
            <div className="flex h-full w-full items-center justify-center bg-blue-600 text-4xl font-bold text-white">
              JP
            </div>
          </div>

          <h3 className="mt-5 text-xl font-bold text-gray-800">
            João Paulo
          </h3>

          <p className="mt-1 text-gray-500">
            Integrante da equipe
          </p>
        </div>

      </div>

      <div className="mt-8 flex justify-center">
        <a
          href="https://github.com/luizindiogo53-sys/Trabalho-de-TICS-2-Trimestre.git"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl bg-gray-900 px-6 py-3 font-semibold text-white shadow-md transition hover:-translate-y-1 hover:bg-gray-800 hover:shadow-lg"
        >
          Ver repositório no GitHub
        </a>
      </div>
    </section>
  );
}