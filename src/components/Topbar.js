 import { useNavigate, useLocation } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";

const tabs = [
  { path: "/", label: "🏠 Inicio" },
  { path: "/chat", label: "💬 Chat" },
  { path: "/noticias", label: "📰 Noticias" },
  { path: "/publicidad", label: "📢 Publicidad" },
  { path: "/eventos", label: "🎉 Eventos" },
];

export default function Topbar({ user }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav style={{
      background: "#fff", borderBottom: "1px solid #eef5f1",
      display: "flex", alignItems: "center", padding: "0 1.6rem",
      height: 58, gap: 14, position: "sticky", top: 0, zIndex: 200,
      boxShadow: "0 1px 8px rgba(0,0,0,0.06)"
    }}>
      <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "1.2rem", flexShrink: 0 }}>
        Caquet<span style={{ color: "#28a85a" }}>á</span>Chat
      </div>

      <div style={{ display: "flex", gap: 1, flex: 1, overflowX: "auto" }}>
        {tabs.map(t => (
          <button key={t.path} onClick={() => navigate(t.path)} style={{
            background: "none", border: "none",
            borderBottom: location.pathname === t.path ? "2px solid #28a85a" : "2px solid transparent",
            color: location.pathname === t.path ? "#1a6b3a" : "#5a7a65",
            padding: "0 14px", height: 58, fontSize: "0.8rem", fontWeight: location.pathname === t.path ? 600 : 500,
            cursor: "pointer", whiteSpace: "nowrap", fontFamily: "'DM Sans',sans-serif", transition: "all 0.2s"
          }}>
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
        {user.photoURL
          ? <img src={user.photoURL} alt="" style={{ width: 34, height: 34, borderRadius: "50%", border: "2px solid #e8f5ee" }} />
          : <div style={{ width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg,#1a6b3a,#28a85a)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: "0.68rem", fontWeight: 700 }}>
              {user.displayName?.charAt(0) || "U"}
            </div>
        }
        <span style={{ fontSize: "0.78rem", color: "#2d4a38", fontWeight: 500 }}>
          {user.displayName?.split(" ")[0]}
        </span>
        <button onClick={() => signOut(auth)} style={{
          background: "#eef5f1", border: "1px solid #c2e0cd", color: "#5a7a65",
          borderRadius: 8, width: 32, height: 32, cursor: "pointer", fontSize: "0.8rem",
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>⏻</button>
      </div>
    </nav>
  );
}
