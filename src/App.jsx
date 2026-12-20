import React, { useState, useRef } from "react";

export default function App() {
  const [name, setName] = useState("My Husband");
  const [isEditing, setIsEditing] = useState(false);
  const [likes, setLikes] = useState(0);
  const [hearts, setHearts] = useState([]);
  const [isPopping, setIsPopping] = useState(false);
  const idRef = useRef(0);

  const spawnHeart = (e) => {
    if (isEditing) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX ? e.clientX - rect.left : rect.width / 2;
    const y = e.clientY ? e.clientY - rect.top : rect.height / 2;
    const id = idRef.current++;
    const colors = ["#FF2E63", "#FF4B7D", "#FF6B9D", "#E1306C", "#FF8FAB"];
    const color = colors[id % colors.length];
    const drift = (Math.random() - 0.5) * 60;

    setLikes((prev) => prev + 1);
    setHearts((prev) => [...prev, { id, x, y, color, drift }]);
    setIsPopping(true);

    setTimeout(() => setIsPopping(false), 280);
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== id));
    }, 950);
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(145deg, #FFF0F5 0%, #FFE4EC 50%, #FDE2E4 100%)",
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "24px",
        overflow: "hidden",
        userSelect: "none",
      }}
    >
      <style>{`
        @keyframes floatUp {
          0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(0.5);
          }
          30% {
            opacity: 1;
            transform: translate(calc(-50% + var(--drift) * 0.4), -80px) scale(1.35);
          }
          100% {
            opacity: 0;
            transform: translate(calc(-50% + var(--drift)), -170px) scale(1);
          }
        }
        @keyframes pulseHeart {
          0% { transform: scale(1); }
          50% { transform: scale(1.32); }
          100% { transform: scale(1); }
        }
      `}</style>

      <p
        style={{
          fontSize: "13px",
          letterSpacing: "2.5px",
          textTransform: "uppercase",
          color: "#C9184A",
          fontWeight: 600,
          marginBottom: "18px",
        }}
      >
        Tap the name bar to send love
      </p>

      {/* Interactive Name Bar */}
      <div
        onClick={spawnHeart}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") spawnHeart(e);
        }}
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          width: "100%",
          maxWidth: "420px",
          padding: "20px 26px",
          borderRadius: "999px",
          background: "linear-gradient(135deg, #FF2E63 0%, #E1306C 55%, #FF758F 100%)",
          color: "#FFFFFF",
          boxShadow: "0 18px 40px rgba(225, 48, 108, 0.38)",
          cursor: isEditing ? "default" : "pointer",
          transition: "transform 0.12s ease",
          transform: isPopping ? "scale(0.97)" : "scale(1)",
        }}
      >
        {/* Floating Instagram-style Hearts */}
        {hearts.map((heart) => (
          <span
            key={heart.id}
            style={{
              position: "absolute",
              left: `${heart.x}px`,
              top: `${heart.y}px`,
              fontSize: "42px",
              color: heart.color,
              pointerEvents: "none",
              textShadow: "0 6px 16px rgba(0,0,0,0.18)",
              "--drift": `${heart.drift}px`,
              animation: "floatUp 0.95s cubic-bezier(0.22, 1, 0.36, 1) forwards",
              zIndex: 10,
            }}
          >
            ❤️
          </span>
        ))}

        {/* Name Display / Inline Editor */}
        {isEditing ? (
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => setIsEditing(false)}
            onKeyDown={(e) => {
              if (e.key === "Enter") setIsEditing(false);
            }}
            onClick={(e) => e.stopPropagation()}
            placeholder="Type his name..."
            style={{
              flex: 1,
              fontSize: "24px",
              fontWeight: 700,
              color: "#FFFFFF",
              background: "rgba(255,255,255,0.22)",
              border: "1px solid rgba(255,255,255,0.5)",
              borderRadius: "999px",
              padding: "6px 14px",
              outline: "none",
            }}
          />
        ) : (
          <span
            style={{
              flex: 1,
              fontSize: "26px",
              fontWeight: 700,
              letterSpacing: "0.3px",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {name || "Hi Srinivas"}
          </span>
        )}

        {/* Right-side Controls: Heart Badge + Edit Name */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span
            style={{
              fontSize: "28px",
              display: "inline-block",
              animation: isPopping ? "pulseHeart 0.28s ease" : "none",
            }}
          >
            {likes > 0 ? "❤️" : "🤍"}
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsEditing((prev) => !prev);
            }}
            title="Edit name"
            style={{
              background: "rgba(255,255,255,0.25)",
              border: "none",
              color: "#FFFFFF",
              borderRadius: "999px",
              padding: "6px 12px",
              fontSize: "12px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {isEditing ? "Done" : "Edit"}
          </button>
        </div>
      </div>

      {/* Live Counter */}
      <p
        style={{
          marginTop: "24px",
          fontSize: "18px",
          fontWeight: 600,
          color: "#800F2F",
        }}
      >
        {likes === 0
          ? "Give it a tap!"
          : `${likes.toLocaleString()} ${likes === 1 ? "heart" : "hearts"} sent to ${name || "My Husband"} ❤️`}
      </p>
    </main>
  );
}