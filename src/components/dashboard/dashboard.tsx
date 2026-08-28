export default function Dashboard() {
  return (
    <main
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "400px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <h1 style={{ textAlign: "center" }}>
          Banco Aula
        </h1>

        <h2 style={{ textAlign: "center" }}>
          Extrato
        </h2>

        <div
          style={{
            border: "2px solid black",
            padding: "20px",
          }}
        >
          <p>Conta: 2026</p>
          <p>Saldo: R$ 1.000,00</p>
        </div>
      </div>
    </main>
  );
}