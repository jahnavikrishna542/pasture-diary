import React, { useState } from "react";

export default function App() {
  const [clicks, setClicks] = useState(0);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FAF8F3",
        color: "#1E3A2F",
        fontFamily: "system-ui, sans-serif",
        padding: "24px",
        textAlign: "center",
      }}
    >
      <p style={{ fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", margin: 0 }}>
        Deployment Test
      </p>
      <h1 style={{ fontSize: "40px", margin: "12px 0" }}>Pasture &amp; Co. is Live!</h1>
      <p style={{ maxWidth: "420px", opacity: 0.8, marginBottom: "24px" }}>
        If you can see this page and the button below updates, your React build and Vercel link are
        working properly.
      </p>
      <button
        type="button"
        onClick={() => setClicks((c) => c + 1)}
        style={{
          backgroundColor: "#1E3A2F",
          color: "#FAF8F3",
          border: "none",
          borderRadius: "999px",
          padding: "12px 24px",
          fontSize: "15px",
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        Test Button ({clicks})
      </button>
    </main>
  );
}