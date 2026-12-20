import React, { useState } from "react";

export default function App() {
  const [hearts, setHearts] = useState(0);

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
        Click the button below to test your live React app.
      </p>

      <button
        type="button"
        onClick={() => setHearts((h) => h + 1)}
        style={{
          background: "linear-gradient(135deg, #FF5E62 0%, #FF9966 50%, #E1306C 100%)",
          color: "#FFFFFF",
          border: "none",
          borderRadius: "999px",
          padding: "14px 32px",
          fontSize: "16px",
          fontWeight: 700,
          cursor: "pointer",
          boxShadow: "0 8px 20px rgba(225, 48, 108, 0.35)",
          transition: "transform 0.15s ease",
        }}
      >
        Click for Love ✨
      </button>

      {hearts > 0 && (
        <div style={{ marginTop: "24px", fontSize: "48px", lineHeight: 1.2 }}>
          <span role="img" aria-label="love">
            ❤️
          </span>
          <p style={{ fontSize: "15px", margin: "8px 0 0", fontWeight: 600 }}>
            Sent {hearts} {hearts === 1 ? "time" : "times"}
          </p>
        </div>
      )}
    </main>
  );
}