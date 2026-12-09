import Link from "next/link";

// 404 para URLs fora de qualquer idioma (ex.: /arquivo.xyz, que o proxy não toca).
// O layout raiz não renderiza <html>, então esta página precisa trazer o seu.
export default function RootNotFound() {
  return (
    <html lang="pt">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b0c10",
          color: "#e7e5e4",
          fontFamily: "Georgia, serif",
          textAlign: "center",
        }}
      >
        <main>
          <p style={{ color: "#c24d2c", letterSpacing: "0.3em", fontSize: 12 }}>404</p>
          <h1 style={{ color: "#d4b483", fontSize: 40, margin: "16px 0 32px" }}>Caminho perdido</h1>
          <Link href="/" style={{ color: "#d4b483" }}>
            Voltar ao início
          </Link>
        </main>
      </body>
    </html>
  );
}
