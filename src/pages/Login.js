import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "../firebase/config";

export default function Login() {
  const handleGoogle = async () => {
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (e) {
      alert("Error: " + e.message);
    }
  };

  const GoogleIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );

  return (
    <div style={{
      minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center",
      background:"linear-gradient(160deg,#f0faf4 0%,#e8f5ee 50%,#f5fdf8 100%)",
      position:"relative", overflow:"hidden"
    }}>
      <div style={{ position:"absolute", width:600, height:600, borderRadius:"50%", background:"radial-gradient(circle,rgba(40,168,90,0.08),transparent 70%)", top:-200, right:-150, pointerEvents:"none" }} />
      <div style={{ position:"absolute", width:400, height:400, borderRadius:"50%", background:"radial-gradient(circle,rgba(40,168,90,0.06),transparent 70%)", bottom:-100, left:-100, pointerEvents:"none" }} />

      <div style={{
        position:"relative", zIndex:2, width:380, maxWidth:"92vw", textAlign:"center",
        background:"#fff", borderRadius:24, padding:"2.5rem 2rem",
        boxShadow:"0 20px 60px rgba(0,0,0,0.08), 0 0 0 1px rgba(26,107,58,0.08)"
      }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:6, background:"#e8f5ee", border:"1px solid rgba(26,107,58,0.16)", borderRadius:20, padding:"5px 14px", marginBottom:"1.8rem" }}>
          <div style={{ width:5, height:5, borderRadius:"50%", background:"#28a85a" }} />
          <span style={{ fontSize:"0.65rem", color:"#1a6b3a", fontWeight:700, letterSpacing:"0.08em", textTransform:"uppercase" }}>Comunidad del Caquetá</span>
        </div>

        <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"2.2rem", fontWeight:800, color:"#0f2018", lineHeight:1, marginBottom:"0.4rem" }}>
          Caquet<span style={{ color:"#28a85a" }}>á</span>Chat
        </div>
        <p style={{ fontSize:"0.85rem", color:"#5a7a65", marginBottom:"1.8rem", lineHeight:1.6 }}>
          Conecta con tu región.<br />Comparte, conversa y descubre.
        </p>

        <div style={{ display:"flex", justifyContent:"center", gap:6, flexWrap:"wrap", marginBottom:"1.8rem" }}>
          {["💬 Chat","🎙️ Audio","📷 Cámara","📰 Noticias"].map(f => (
            <span key={f} style={{ background:"#e8f5ee", border:"1px solid rgba(26,107,58,0.08)", borderRadius:20, padding:"4px 12px", fontSize:"0.65rem", color:"#2d4a38", fontWeight:500 }}>{f}</span>
          ))}
        </div>

        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:"1.2rem" }}>
          <div style={{ flex:1, height:1, background:"#eef5f1" }} />
          <span style={{ fontSize:"0.65rem", color:"#8aa898" }}>Elige cómo entrar</span>
          <div style={{ flex:1, height:1, background:"#eef5f1" }} />
        </div>

        <button
          onClick={handleGoogle}
          style={{
            display:"flex", alignItems:"center", gap:12, width:"100%",
            padding:"0.85rem 1.2rem", borderRadius:12, border:"1px solid #e0e0e0",
            background:"#fff", color:"#0f2018", fontFamily:"'DM Sans',sans-serif",
            fontSize:"0.85rem", fontWeight:500, cursor:"pointer",
            boxShadow:"0 2px 12px rgba(0,0,0,0.06)", transition:"all 0.2s"
          }}
          onMouseOver={e => e.currentTarget.style.background="#e8f5ee"}
          onMouseOut={e => e.currentTarget.style.background="#fff"}
        >
          <GoogleIcon />
          <span style={{ flex:1, textAlign:"left" }}>Continuar con Google</span>
          <span style={{ fontSize:"0.8rem", color:"#8aa898" }}>→</span>
        </button>

        <p style={{ fontSize:"0.62rem", color:"#8aa898", marginTop:"1.4rem", lineHeight:1.5 }}>
          Al entrar aceptas los términos de uso de CaquetáChat.
        </p>
      </div>
    </div>
  );
}