// Fallback for requests that never reach a locale (middleware rewrites almost everything).
export default function GlobalNotFound() {
  return (
    <html lang="nl">
      <body style={{ fontFamily: "Poppins, system-ui, sans-serif", color: "#0b1f2a", margin: 0 }}>
        <main style={{ maxWidth: 640, margin: "12vh auto", padding: "0 20px" }}>
          <h1 style={{ color: "#00334c" }}>Deze pagina bestaat niet</h1>
          <p>
            <a href="/" style={{ color: "#c2410c", fontWeight: 600 }}>
              Naar de homepage
            </a>{" "}
            ·{" "}
            <a href="/en" lang="en" style={{ color: "#c2410c", fontWeight: 600 }}>
              English homepage
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}
