"use client"

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#0B1F2A", color: "#E6EEF2", fontFamily: "sans-serif" }}>
        <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "2rem" }}>
          <p style={{ letterSpacing: "0.14em", fontSize: "12px", color: "#8FA6B2" }}>Error</p>
          <h1 style={{ fontSize: "2.5rem", fontWeight: 500, letterSpacing: "-0.04em" }}>The site failed to load.</h1>
          <button
            type="button"
            onClick={() => reset()}
            style={{ marginTop: "1.5rem", height: "44px", padding: "0 1rem", background: "#2DD4BF", color: "#0B1F2A", border: 0 }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  )
}
