import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase/config";
import { collection, getDocs } from "firebase/firestore";

export default function Inicio({ user }) {
  const navigate = useNavigate();
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [onlineCount, setOnlineCount] = useState("—");

  useEffect(() => {
    getDocs(collection(db, "presencia")).then(snap => {
      setOnlineCount(snap.size);
      const users = [];
      snap.forEach(d => users.push({ id: d.id, ...d.data() }));
      setOnlineUsers(users.slice(0, 5));
    });
  }, []);

  const noticias = [
    { tag: "vd", tagLabel: "Departamento", emoji: "🌿", title: "Caquetá avanza en conectividad digital para zonas rurales", desc: "El gobierno lanzó un plan para llevar internet a más de 40 veredas del departamento.", tiempo: "Hace 1 hora", autor: "Redacción CaquetáChat" },
  ];
  const miniNoticias = [
    { tag: "az", emoji: "🐟", tagLabel: "Naturaleza", title: "Rescate de tortugas en el Caguán", tiempo: "Hace 2 horas" },
    { tag: "ro", emoji: "🎭", tagLabel: "Cultura", title: "Festival de teatro llega a Florencia", tiempo: "Hace 4 horas" },
    { tag: "na", emoji: "⚽", tagLabel: "Deportes", title: "Caquetá FC clasifica a la final", tiempo: "Ayer" },
  ];
  const accesos = [
    { icon: "💬", title: "Chat", sub: "Salas en vivo", path: "/chat" },
    { icon: "📰", title: "Noticias", sub: "Lo más reciente", path: "/noticias" },
    { icon: "📢", title: "Directorio", sub: "Negocios locales", path: "/publicidad" },
    { icon: "🎉", title: "Eventos", sub: "Agenda cultural", path: "/eventos" },
  ];
  const colors = ["#c8e6c9","#bbdefb","#f8bbd0","#fff9c4","#e1bee7"];

  return (
    <div>
      {/* HERO BANNER */}
      <div style={{ position:"relative", overflow:"hidden", background:"linear-gradient(145deg,#1a6b3a 0%,#218f4c 40%,#1e7a42 70%,#155c31 100%)", padding:"52px 20px 72px" }}>

        {/* Heliconias SVG */}
        {[
          { cls:"h1", style:{ left:"2%", top:"5%", animation:"floatA 8s ease-in-out infinite" } },
          { cls:"h2", style:{ left:"85%", top:"10%", animation:"floatB 10s ease-in-out infinite", animationDelay:"1.5s" } },
          { cls:"h3", style:{ left:"75%", top:"55%", animation:"floatA 11s ease-in-out infinite", animationDelay:"3s" } },
          { cls:"h4", style:{ left:"8%", top:"60%", animation:"floatC 9s ease-in-out infinite", animationDelay:"2s" } },
          { cls:"h5", style:{ left:"45%", top:"5%", animation:"floatB 12s ease-in-out infinite", animationDelay:"0.5s" } },
        ].map((h, i) => (
          <svg key={i} style={{ position:"absolute", opacity:0.22, ...h.style }} width="80" height="120" viewBox="0 0 90 130">
            <ellipse cx="45" cy="100" rx="7" ry="26" fill="#145228" opacity="0.9"/>
            <path d="M45,80 Q20,55 10,30 Q30,45 45,65 Q60,45 80,30 Q70,55 45,80Z" fill="#1a6b3a"/>
            <path d="M45,62 Q21,38 15,16 Q35,34 45,52 Q55,34 75,16 Q69,38 45,62Z" fill={["#e63946","#ff8c00","#e63946","#1a6b3a","#ff4757"][i]} opacity="0.9"/>
            <ellipse cx="45" cy="20" rx="4" ry="7" fill="#ffcc00" opacity="0.85"/>
          </svg>
        ))}

        {/* Onda blanca */}
        <div style={{ position:"absolute", bottom:0, left:0, right:0, height:48, pointerEvents:"none" }}>
          <svg viewBox="0 0 1440 48" preserveAspectRatio="none" style={{ width:"100%", height:"100%" }}>
            <path style={{ animation:"wave1 7s ease-in-out infinite" }} d="M0,24 C200,6 400,42 600,24 C800,6 1000,42 1200,24 C1400,6 1600,42 1800,24 L1800,48 L0,48 Z" fill="rgba(255,255,255,0.7)"/>
            <path style={{ animation:"wave2 9s ease-in-out infinite" }} d="M0,32 C300,14 600,46 900,32 C1200,14 1500,46 1800,32 L1800,48 L0,48 Z" fill="#ffffff"/>
          </svg>
        </div>

        {/* Contenido */}
        <div style={{ maxWidth:1200, margin:"0 auto", position:"relative", zIndex:1, display:"flex", alignItems:"center", justifyContent:"space-between", gap:24, flexWrap:"wrap" }}>
          <div>
            <div style={{ display:"inline-flex", alignItems:"center", gap:7, background:"rgba(255,255,255,0.15)", border:"1px solid rgba(255,255,255,0.3)", borderRadius:20, padding:"5px 14px", marginBottom:16 }}>
              <div style={{ width:5, height:5, borderRadius:"50%", background:"#a8f0c0", animation:"pulse 2s infinite" }} />
              <span style={{ fontSize:"0.63rem", color:"#d4f5e2", fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase" }}>Comunidad del Caquetá</span>
            </div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"2.8rem", fontWeight:800, color:"#fff", lineHeight:1.1, marginBottom:12, textShadow:"0 2px 20px rgba(0,0,0,0.2)" }}>
              Conecta con tu<br /><span style={{ color:"#a8f0c0" }}>región</span> hoy
            </div>
            <p style={{ fontSize:"0.88rem", color:"rgba(255,255,255,0.72)", lineHeight:1.65, maxWidth:460, marginBottom:24 }}>
              El espacio digital de la comunidad caqueteña. Chat en tiempo real, noticias locales, directorio de negocios y más.
            </p>
            <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
              <button onClick={() => navigate("/chat")} style={{ background:"#fff", color:"#1a6b3a", border:"none", borderRadius:12, padding:"12px 26px", fontSize:"0.85rem", fontWeight:700, cursor:"pointer", boxShadow:"0 4px 20px rgba(0,0,0,0.15)", transition:"all 0.2s" }}>
                💬 Entrar al Chat
              </button>
              <button onClick={() => navigate("/noticias")} style={{ background:"rgba(255,255,255,0.15)", color:"#fff", border:"1.5px solid rgba(255,255,255,0.4)", borderRadius:12, padding:"12px 22px", fontSize:"0.85rem", fontWeight:600, cursor:"pointer" }}>
                📰 Ver Noticias
              </button>
            </div>
          </div>
          <div style={{ display:"flex", gap:36 }}>
            {[{val:6,lbl:"Salas activas"},{val:onlineCount,lbl:"En línea"},{val:"∞",lbl:"Mensajes"}].map(s => (
              <div key={s.lbl}>
                <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"2rem", fontWeight:800, color:"#fff", lineHeight:1 }}>{s.val}</div>
                <div style={{ fontSize:"0.63rem", color:"rgba(255,255,255,0.55)", marginTop:4, textTransform:"uppercase", letterSpacing:"0.07em" }}>{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CONTENIDO */}
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"24px 20px", display:"grid", gridTemplateColumns:"1fr 290px", gap:22 }}>
        <div>
          {/* Noticias */}
          <div style={{ fontSize:"0.62rem", fontWeight:700, color:"#8aa898", letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:14, display:"flex", alignItems:"center", gap:10 }}>
            Noticias destacadas
            <div style={{ flex:1, height:1, background:"#eef5f1" }} />
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1.8fr 1fr", gap:14, marginBottom:24 }}>
            {/* Noticia principal */}
            <div onClick={() => navigate("/noticias")} style={{ background:"#fff", border:"1px solid #eef5f1", borderRadius:18, overflow:"hidden", cursor:"pointer", boxShadow:"0 2px 12px rgba(0,0,0,0.06)", transition:"all 0.3s" }}
              onMouseOver={e => { e.currentTarget.style.transform="scale(1.02) translateY(-4px)"; e.currentTarget.style.boxShadow="0 8px 32px rgba(0,0,0,0.1)"; }}
              onMouseOut={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="0 2px 12px rgba(0,0,0,0.06)"; }}
            >
              <div style={{ height:200, background:"linear-gradient(135deg,#e8f5ee,#c8e8d4)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"3.5rem" }}>🌿</div>
              <div style={{ padding:18 }}>
                <span className="h-tag vd">Departamento</span>
                <div style={{ fontSize:"0.97rem", fontWeight:700, color:"#0f2018", lineHeight:1.4, marginBottom:7 }}>Caquetá avanza en conectividad digital para zonas rurales</div>
                <div style={{ fontSize:"0.75rem", color:"#5a7a65", lineHeight:1.55 }}>El gobierno lanzó un plan para llevar internet a más de 40 veredas del departamento.</div>
                <div style={{ display:"flex", marginTop:14, paddingTop:12, borderTop:"1px solid #eef5f1" }}>
                  <span style={{ fontSize:"0.65rem", color:"#8aa898" }}>Redacción CaquetáChat</span>
                  <span style={{ fontSize:"0.65rem", color:"#8aa898", marginLeft:"auto" }}>Hace 1 hora</span>
                </div>
              </div>
            </div>

            {/* Mini noticias */}
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {miniNoticias.map((n, i) => (
                <div key={i} onClick={() => navigate("/noticias")} style={{ background:"#fff", border:"1px solid #eef5f1", borderRadius:14, display:"flex", gap:12, alignItems:"center", padding:13, cursor:"pointer", boxShadow:"0 2px 12px rgba(0,0,0,0.06)", transition:"all 0.3s" }}
                  onMouseOver={e => { e.currentTarget.style.transform="scale(1.03) translateX(4px)"; e.currentTarget.style.boxShadow="0 8px 32px rgba(0,0,0,0.1)"; }}
                  onMouseOut={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="0 2px 12px rgba(0,0,0,0.06)"; }}
                >
                  <div style={{ width:46, height:46, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.4rem", flexShrink:0, background: n.tag==="az"?"#e8f0ff":n.tag==="ro"?"#fff0f5":"#fff7e6", border:`1px solid ${n.tag==="az"?"#bfcfff":n.tag==="ro"?"#fbc8da":"#f5d48a"}` }}>
                    {n.emoji}
                  </div>
                  <div>
                    <span className={`h-tag ${n.tag}`} style={{ marginBottom:4 }}>{n.tagLabel}</span>
                    <div style={{ fontSize:"0.8rem", fontWeight:600, color:"#0f2018", lineHeight:1.3 }}>{n.title}</div>
                    <div style={{ fontSize:"0.64rem", color:"#8aa898", marginTop:3 }}>{n.tiempo}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Accesos rápidos */}
          <div style={{ fontSize:"0.62rem", fontWeight:700, color:"#8aa898", letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:14, display:"flex", alignItems:"center", gap:10 }}>
            Accesos rápidos
            <div style={{ flex:1, height:1, background:"#eef5f1" }} />
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
            {accesos.map(a => (
              <div key={a.path} onClick={() => navigate(a.path)} style={{ background:"#fff", border:"1px solid #eef5f1", borderRadius:16, padding:"20px 12px", textAlign:"center", cursor:"pointer", boxShadow:"0 2px 12px rgba(0,0,0,0.06)", transition:"all 0.3s" }}
                onMouseOver={e => { e.currentTarget.style.transform="scale(1.07) translateY(-5px)"; e.currentTarget.style.boxShadow="0 8px 32px rgba(0,0,0,0.1)"; e.currentTarget.style.borderColor="rgba(26,107,58,0.16)"; }}
                onMouseOut={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="0 2px 12px rgba(0,0,0,0.06)"; e.currentTarget.style.borderColor="#eef5f1"; }}
              >
                <div style={{ fontSize:"2rem", marginBottom:10 }}>{a.icon}</div>
                <div style={{ fontSize:"0.8rem", fontWeight:700, color:"#0f2018" }}>{a.title}</div>
                <div style={{ fontSize:"0.65rem", color:"#8aa898", marginTop:3 }}>{a.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* SIDEBAR */}
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          {/* Clima */}
          <div style={{ background:"#fff", border:"1px solid #eef5f1", borderRadius:18, overflow:"hidden", boxShadow:"0 2px 12px rgba(0,0,0,0.06)" }}>
            <div style={{ padding:"12px 16px", borderBottom:"1px solid #eef5f1", background:"#f7faf8", display:"flex", alignItems:"center", gap:9 }}>
              <span>🌤️</span>
              <span style={{ fontSize:"0.67rem", fontWeight:700, color:"#2d4a38", letterSpacing:"0.07em", textTransform:"uppercase" }}>Clima — Florencia</span>
            </div>
            <div style={{ padding:16 }}>
              <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:14 }}>
                <span style={{ fontSize:"2.8rem" }}>⛅</span>
                <div>
                  <div style={{ fontSize:"0.72rem", color:"#28a85a", fontWeight:600, marginBottom:2 }}>Florencia, Caquetá</div>
                  <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"2.4rem", fontWeight:800, color:"#0f2018", lineHeight:1 }}>28°C</div>
                  <div style={{ fontSize:"0.72rem", color:"#5a7a65" }}>Parcialmente nublado</div>
                </div>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8, paddingTop:12, borderTop:"1px solid #eef5f1" }}>
                {[{val:"82%",lbl:"Humedad"},{val:"18km/h",lbl:"Viento"},{val:"26°C",lbl:"Sensación"}].map(s => (
                  <div key={s.lbl} style={{ background:"#f7faf8", borderRadius:10, padding:"8px 6px", textAlign:"center", border:"1px solid #eef5f1" }}>
                    <div style={{ fontSize:"0.84rem", fontWeight:700, color:"#1a6b3a" }}>{s.val}</div>
                    <div style={{ fontSize:"0.58rem", color:"#8aa898", textTransform:"uppercase", letterSpacing:"0.05em", marginTop:2 }}>{s.lbl}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Publicidad */}
          <div onClick={() => navigate("/publicidad")} style={{ background:"#fff", border:"1px solid #fde8c8", borderRadius:18, padding:16, cursor:"pointer", boxShadow:"0 2px 12px rgba(0,0,0,0.06)", transition:"all 0.25s" }}
            onMouseOver={e => { e.currentTarget.style.borderColor="#f5b94a"; e.currentTarget.style.transform="translateY(-2px)"; }}
            onMouseOut={e => { e.currentTarget.style.borderColor="#fde8c8"; e.currentTarget.style.transform="none"; }}
          >
            <div style={{ fontSize:"0.6rem", color:"#b45309", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:10, fontWeight:700 }}>Publicidad</div>
            <div style={{ textAlign:"center" }}>
              <div style={{ fontSize:"2rem", marginBottom:8 }}>🛒</div>
              <div style={{ fontSize:"0.9rem", fontWeight:700, color:"#b45309", marginBottom:3 }}>Mercado Caquetá</div>
              <div style={{ fontSize:"0.7rem", color:"#5a7a65", marginBottom:12 }}>Productos frescos de tu región</div>
              <button style={{ background:"linear-gradient(135deg,#f5a623,#e67e00)", color:"#fff", border:"none", borderRadius:10, padding:"8px 16px", fontSize:"0.74rem", fontWeight:700, cursor:"pointer", width:"100%" }}>Ver oferta →</button>
            </div>
          </div>

          {/* En línea */}
          <div style={{ background:"#fff", border:"1px solid #eef5f1", borderRadius:18, overflow:"hidden", boxShadow:"0 2px 12px rgba(0,0,0,0.06)" }}>
            <div style={{ padding:"12px 16px", borderBottom:"1px solid #eef5f1", background:"#f7faf8", display:"flex", alignItems:"center", gap:9 }}>
              <span>👥</span>
              <span style={{ fontSize:"0.67rem", fontWeight:700, color:"#2d4a38", letterSpacing:"0.07em", textTransform:"uppercase" }}>En línea ahora</span>
            </div>
            <div style={{ padding:16 }}>
              {onlineUsers.length === 0
                ? <div style={{ fontSize:"0.75rem", color:"#8aa898" }}>Sin usuarios aún</div>
                : onlineUsers.map((u, i) => (
                  <div key={u.id} style={{ display:"flex", alignItems:"center", gap:9, padding:"7px 0", borderBottom: i < onlineUsers.length-1 ? "1px solid #eef5f1" : "none" }}>
                    {u.foto
                      ? <img src={u.foto} alt="" style={{ width:30, height:30, borderRadius:"50%", border:"2px solid #eef5f1" }} />
                      : <div style={{ width:30, height:30, borderRadius:"50%", background:colors[i%colors.length], display:"flex", alignItems:"center", justifyContent:"center", fontSize:"0.62rem", fontWeight:700, color:"#1a3a28", border:"2px solid #eef5f1" }}>
                          {(u.nombre||"U").charAt(0).toUpperCase()}
                        </div>
                    }
                    <span style={{ fontSize:"0.78rem", fontWeight:500, color:"#0f2018", flex:1 }}>{(u.nombre||"Usuario").split(" ")[0]}</span>
                    <div style={{ width:8, height:8, borderRadius:"50%", background:"#28a85a", boxShadow:"0 0 6px rgba(40,168,90,0.5)" }} />
                  </div>
                ))
              }
              <button onClick={() => navigate("/chat")} style={{ background:"linear-gradient(135deg,#1a6b3a,#28a85a)", color:"#fff", border:"none", borderRadius:12, padding:10, fontSize:"0.77rem", fontWeight:600, cursor:"pointer", marginTop:12, width:"100%", boxShadow:"0 4px 16px rgba(26,107,58,0.25)" }}>
                Ir al chat →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}