import { useState, useEffect, useRef } from "react";
import { db } from "../firebase/config";
import {
  collection, addDoc, query, orderBy,
  limit, onSnapshot, serverTimestamp
} from "firebase/firestore";

const salas = [
  { id:"plaza", emoji:"🌿", nombre:"Plaza Caquetá" },
  { id:"cultura", emoji:"🎵", nombre:"Cultura y Arte" },
  { id:"empleo", emoji:"💼", nombre:"Empleo" },
  { id:"naturaleza", emoji:"🐟", nombre:"Naturaleza" },
  { id:"deportes", emoji:"⚽", nombre:"Deportes" },
  { id:"salud", emoji:"🏥", nombre:"Salud" },
];
const colors = ["#c8e6c9","#bbdefb","#f8bbd0","#fff9c4","#e1bee7"];

export default function Chat({ user }) {
  const [sala, setSala] = useState("plaza");
  const [msgs, setMsgs] = useState([]);
  const [input, setInput] = useState("");
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [privChat, setPrivChat] = useState(null);
  const [privMsgs, setPrivMsgs] = useState([]);
  const [privInput, setPrivInput] = useState("");
  const [rec, setRec] = useState(false);
  const msgsEndRef = useRef(null);
  const mrRef = useRef(null);
  const chunksRef = useRef([]);

  // Mensajes de sala
  useEffect(() => {
    const q = query(
      collection(db, "salas", sala, "mensajes"),
      orderBy("timestamp","asc"), limit(60)
    );
    const unsub = onSnapshot(q, snap => {
      setMsgs(snap.docs.map(d => ({ id:d.id, ...d.data() })));
    });
    return unsub;
  }, [sala]);

  // Scroll al fondo
  useEffect(() => {
    msgsEndRef.current?.scrollIntoView({ behavior:"smooth" });
  }, [msgs]);

  // Usuarios en línea
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "presencia"), snap => {
      setOnlineUsers(snap.docs.map(d => ({ id:d.id, ...d.data() })));
    });
    return unsub;
  }, []);

  // Chat privado
  useEffect(() => {
    if (!privChat) return;
    const chatId = [user.uid, privChat.id].sort().join("_");
    const q = query(
      collection(db, "privados", chatId, "mensajes"),
      orderBy("timestamp","asc"), limit(100)
    );
    const unsub = onSnapshot(q, snap => {
      setPrivMsgs(snap.docs.map(d => ({ id:d.id, ...d.data() })));
    });
    return unsub;
  }, [privChat, user.uid]);

  const enviar = async () => {
    if (!input.trim()) return;
    await addDoc(collection(db,"salas",sala,"mensajes"), {
      tipo:"texto", texto:input,
      uid:user.uid, nombre:user.displayName||"Usuario",
      foto:user.photoURL||"", timestamp:serverTimestamp()
    });
    setInput("");
  };

  const enviarPrivado = async () => {
    if (!privInput.trim() || !privChat) return;
    const chatId = [user.uid, privChat.id].sort().join("_");
    await addDoc(collection(db,"privados",chatId,"mensajes"), {
      tipo:"texto", texto:privInput,
      uid:user.uid, nombre:user.displayName||"Usuario",
      timestamp:serverTimestamp()
    });
    setPrivInput("");
  };

  const toggleAudio = async () => {
    if (!rec) {
      try {
        const st = await navigator.mediaDevices.getUserMedia({ audio:true });
        chunksRef.current = [];
        const mr = new MediaRecorder(st);
        mrRef.current = mr;
        mr.ondataavailable = e => chunksRef.current.push(e.data);
        mr.onstop = async () => {
          st.getTracks().forEach(t => t.stop());
          const b = new Blob(chunksRef.current, { type:"audio/webm" });
          const r = new FileReader();
          r.onloadend = async () => {
            await addDoc(collection(db,"salas",sala,"mensajes"), {
              tipo:"audio", url:r.result,
              dur:"0:0"+Math.floor(chunksRef.current.length/2),
              uid:user.uid, nombre:user.displayName||"Usuario",
              foto:user.photoURL||"", timestamp:serverTimestamp()
            });
          };
          r.readAsDataURL(b);
        };
        mr.start();
        setRec(true);
      } catch(e) { alert("Permite el micrófono"); }
    } else {
      mrRef.current?.stop();
      setRec(false);
    }
  };

  const subirImagen = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onloadend = async () => {
      if (r.result.length > 900000) { alert("Imagen muy grande. Máx 700KB"); return; }
      await addDoc(collection(db,"salas",sala,"mensajes"), {
        tipo:"imagen", url:r.result, nf:f.name,
        uid:user.uid, nombre:user.displayName||"Usuario",
        foto:user.photoURL||"", timestamp:serverTimestamp()
      });
    };
    r.readAsDataURL(f);
  };

  const formatTime = ts => ts?.toDate?.()?.toLocaleTimeString("es-CO",{hour:"2-digit",minute:"2-digit"})||"";

  return (
    <div style={{ display:"grid", gridTemplateColumns:"220px 1fr 210px", height:"calc(100vh - 58px)", overflow:"hidden" }}>

      {/* PANEL IZQUIERDO */}
      <div style={{ background:"#f7faf8", borderRight:"1px solid #eef5f1", overflowY:"auto", display:"flex", flexDirection:"column" }}>
        <div style={{ padding:"14px 16px", fontSize:"0.63rem", fontWeight:700, color:"#5a7a65", letterSpacing:"0.1em", textTransform:"uppercase", borderBottom:"1px solid #eef5f1", background:"#f7faf8", position:"sticky", top:0, zIndex:2 }}>
          💬 Salas de Chat
        </div>
        {salas.map(s => (
          <div key={s.id} onClick={() => setSala(s.id)} style={{
            display:"flex", alignItems:"center", gap:9, padding:"10px 16px",
            cursor:"pointer", borderLeft: sala===s.id ? "3px solid #28a85a" : "3px solid transparent",
            background: sala===s.id ? "#e8f5ee" : "transparent", transition:"all 0.18s"
          }}>
            <div style={{ width:6, height:6, borderRadius:"50%", background:"#28a85a", flexShrink:0 }} />
            <span style={{ fontSize:"1rem" }}>{s.emoji}</span>
            <span style={{ fontSize:"0.8rem", fontWeight: sala===s.id?700:500, color: sala===s.id?"#1a6b3a":"#2d4a38" }}>{s.nombre}</span>
          </div>
        ))}
      </div>

      {/* PANEL CENTRAL */}
      <div style={{ display:"flex", flexDirection:"column", height:"calc(100vh - 58px)", overflow:"hidden", background:"#f7faf8" }}>
        {/* Header */}
        <div style={{ background:"#fff", borderBottom:"1px solid #eef5f1", padding:"12px 18px", display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0, boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>
          <div>
            <div style={{ fontWeight:700, fontSize:"0.96rem", color:"#0f2018", display:"flex", alignItems:"center", gap:8 }}>
              <div style={{ width:8, height:8, borderRadius:"50%", background:"#28a85a", boxShadow:"0 0 8px rgba(40,168,90,0.5)" }} />
              {salas.find(s=>s.id===sala)?.nombre}
            </div>
            <div style={{ fontSize:"0.66rem", color:"#8aa898", marginTop:2 }}>{msgs.length} mensajes en esta sala</div>
          </div>
          <div style={{ display:"flex", gap:6 }}>
            {["📹 Video","📞 Llamar"].map(b => (
              <button key={b} onClick={() => alert("Próximamente")} style={{ background:"#e8f5ee", border:"1px solid rgba(26,107,58,0.16)", borderRadius:8, padding:"6px 13px", fontSize:"0.73rem", cursor:"pointer", color:"#1a6b3a", fontWeight:600 }}>{b}</button>
            ))}
          </div>
        </div>

        {/* Mensajes */}
        <div style={{ flex:1, overflowY:"auto", padding:16, display:"flex", flexDirection:"column", gap:10 }}>
          {msgs.length === 0 && (
            <div style={{ textAlign:"center", color:"#8aa898", fontSize:"0.85rem", margin:"auto", padding:"2rem" }}>
              <div style={{ fontSize:"2.5rem", marginBottom:10 }}>🌿</div>
              Selecciona una sala para comenzar
            </div>
          )}
          {msgs.map(m => {
            const me = m.uid === user.uid;
            const lt = (m.nombre||"U").charAt(0).toUpperCase();
            const col = colors[(m.nombre||"").charCodeAt(0)%colors.length];
            return (
              <div key={m.id} style={{ display:"flex", gap:8, alignItems:"flex-end", maxWidth:"76%", alignSelf:me?"flex-end":"flex-start", flexDirection:me?"row-reverse":"row" }}>
                {!me && (
                  m.foto
                    ? <img src={m.foto} alt="" style={{ width:29, height:29, borderRadius:"50%", border:"2px solid #eef5f1", flexShrink:0 }} />
                    : <div style={{ width:29, height:29, borderRadius:"50%", background:col, color:"#1a3a28", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"0.6rem", fontWeight:700, flexShrink:0, border:"2px solid #eef5f1" }}>{lt}</div>
                )}
                <div>
                  {!me && <div style={{ fontSize:"0.61rem", fontWeight:600, color:"#28a85a", marginBottom:3 }}>{m.nombre||"U"}</div>}
                  {m.tipo==="texto" && (
                    <div style={{ background:me?"linear-gradient(135deg,#1a6b3a,#28a85a)":"#fff", border:me?"none":"1px solid #eef5f1", borderRadius:me?"16px 16px 4px 16px":"16px 16px 16px 4px", padding:"9px 14px", fontSize:"0.83rem", lineHeight:1.5, color:me?"#fff":"#0f2018", boxShadow:"0 2px 12px rgba(0,0,0,0.06)" }}>
                      {m.texto}
                    </div>
                  )}
                  {m.tipo==="imagen" && (
                    <div style={{ background:"#fff", border:"1px solid #eef5f1", borderRadius:12, overflow:"hidden", maxWidth:200 }}>
                      <img src={m.url} alt="" style={{ width:"100%", maxHeight:160, objectFit:"cover", display:"block" }} />
                    </div>
                  )}
                  {m.tipo==="audio" && (
                    <div style={{ background:"#fff", border:"1px solid #eef5f1", borderRadius:12, padding:"8px 13px", display:"flex", alignItems:"center", gap:9, minWidth:170 }}>
                      <button onClick={() => new Audio(m.url).play()} style={{ width:30, height:30, borderRadius:"50%", background:"linear-gradient(135deg,#1a6b3a,#28a85a)", border:"none", color:"#fff", cursor:"pointer" }}>▶</button>
                      <span style={{ fontSize:"0.62rem", color:"#8aa898" }}>{m.dur||"0:10"}</span>
                    </div>
                  )}
                  <div style={{ fontSize:"0.59rem", color:"#8aa898", marginTop:3, textAlign:me?"right":"left" }}>
                    {formatTime(m.timestamp)}{me?" ✓✓":""}
                  </div>
                </div>
              </div>
            );
          })}
          <div ref={msgsEndRef} />
        </div>

        {/* Input */}
        <div style={{ background:"#fff", borderTop:"1px solid #eef5f1", padding:"10px 14px", flexShrink:0 }}>
          <div style={{ display:"flex", gap:5, marginBottom:8, flexWrap:"wrap" }}>
            <button onClick={toggleAudio} style={{ background:rec?"#fff0f0":"#e8f5ee", border:`1px solid ${rec?"#fca5a5":"rgba(26,107,58,0.08)"}`, borderRadius:8, padding:"5px 11px", fontSize:"0.71rem", cursor:"pointer", color:rec?"#dc2626":"#1a6b3a", fontWeight:500 }}>
              {rec ? "⏹️ Detener" : "🎙️ Audio"}
            </button>
            <label style={{ background:"#e8f5ee", border:"1px solid rgba(26,107,58,0.08)", borderRadius:8, padding:"5px 11px", fontSize:"0.71rem", cursor:"pointer", color:"#1a6b3a", fontWeight:500 }}>
              📷 Imagen <input type="file" accept="image/*" style={{ display:"none" }} onChange={subirImagen} />
            </label>
            <label style={{ background:"#e8f5ee", border:"1px solid rgba(26,107,58,0.08)", borderRadius:8, padding:"5px 11px", fontSize:"0.71rem", cursor:"pointer", color:"#1a6b3a", fontWeight:500 }}>
              📷 Cámara <input type="file" accept="image/*" capture="environment" style={{ display:"none" }} onChange={subirImagen} />
            </label>
          </div>
          <div style={{ display:"flex", gap:8, alignItems:"flex-end" }}>
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();enviar();} }}
              placeholder="Escribe un mensaje..."
              rows={1}
              style={{ flex:1, border:"1.5px solid #eef5f1", borderRadius:16, padding:"9px 15px", fontSize:"0.85rem", outline:"none", resize:"none", background:"#f7faf8", color:"#0f2018", fontFamily:"'DM Sans',sans-serif", maxHeight:100 }}
              onFocus={e => { e.target.style.borderColor="#28a85a"; e.target.style.background="#fff"; }}
              onBlur={e => { e.target.style.borderColor="#eef5f1"; e.target.style.background="#f7faf8"; }}
            />
            <button onClick={enviar} style={{ background:"linear-gradient(135deg,#28a85a,#1a6b3a)", color:"#fff", border:"none", borderRadius:"50%", width:40, height:40, cursor:"pointer", fontSize:"0.85rem", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, boxShadow:"0 4px 14px rgba(26,107,58,0.35)" }}>➤</button>
          </div>
        </div>
      </div>

      {/* PANEL DERECHO */}
      <div style={{ background:"#fff", borderLeft:"1px solid #eef5f1", overflowY:"auto", display:"flex", flexDirection:"column" }}>
        <div style={{ padding:"13px 14px", fontSize:"0.63rem", fontWeight:700, color:"#5a7a65", letterSpacing:"0.1em", textTransform:"uppercase", borderBottom:"1px solid #eef5f1", position:"sticky", top:0, background:"#fff", zIndex:2 }}>
          Comunidad
          <div style={{ display:"flex", alignItems:"center", gap:5, marginTop:5, fontSize:"0.66rem", color:"#28a85a", fontWeight:600, textTransform:"none", letterSpacing:0 }}>
            <div style={{ width:6, height:6, borderRadius:"50%", background:"#28a85a", boxShadow:"0 0 6px rgba(40,168,90,0.5)" }} />
            {onlineUsers.filter(u=>u.id!==user.uid).length} en línea
          </div>
        </div>
        <div style={{ paddingTop:6 }}>
          <div style={{ fontSize:"0.59rem", fontWeight:700, color:"#8aa898", textTransform:"uppercase", letterSpacing:"0.1em", padding:"8px 12px 3px" }}>En línea</div>
          {onlineUsers.filter(u=>u.id!==user.uid).map((u,i) => {
            const lt = (u.nombre||"U").charAt(0).toUpperCase();
            const col = colors[(u.nombre||"").charCodeAt(0)%colors.length];
            return (
              <div key={u.id} onClick={() => setPrivChat(u)} style={{ display:"flex", alignItems:"center", gap:9, padding:"8px 12px", cursor:"pointer", transition:"all 0.18s", borderRadius:10, margin:"2px 6px" }}
                onMouseOver={e => { e.currentTarget.style.background="#e8f5ee"; }}
                onMouseOut={e => { e.currentTarget.style.background="transparent"; }}
              >
                <div style={{ position:"relative", flexShrink:0 }}>
                  {u.foto
                    ? <img src={u.foto} alt="" style={{ width:30, height:30, borderRadius:"50%", border:"2px solid #eef5f1" }} />
                    : <div style={{ width:30, height:30, borderRadius:"50%", background:col, color:"#1a3a28", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"0.62rem", fontWeight:700, border:"2px solid #eef5f1" }}>{lt}</div>
                  }
                  <div style={{ position:"absolute", bottom:0, right:0, width:9, height:9, borderRadius:"50%", background:"#28a85a", border:"2px solid #fff" }} />
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:"0.73rem", fontWeight:600, color:"#0f2018", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{u.nombre||"Usuario"}</div>
                  <div style={{ fontSize:"0.61rem", color:"#8aa898", marginTop:1 }}>📍 Caquetá</div>
                </div>
                <span style={{ fontSize:"0.7rem", color:"#28a85a" }}>💬</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* CHAT PRIVADO */}
      {privChat && (
        <div style={{ position:"fixed", bottom:16, right:16, width:318, background:"#fff", border:"1px solid rgba(26,107,58,0.16)", borderRadius:20, boxShadow:"0 20px 60px rgba(0,0,0,0.12)", zIndex:400, display:"flex", flexDirection:"column", overflow:"hidden" }}>
          <div style={{ background:"linear-gradient(135deg,#1a6b3a,#28a85a)", padding:"12px 14px", display:"flex", alignItems:"center", gap:9, flexShrink:0 }}>
            <div style={{ width:30, height:30, borderRadius:"50%", background:"rgba(255,255,255,0.3)", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"0.62rem", fontWeight:700, flexShrink:0, overflow:"hidden", border:"2px solid rgba(255,255,255,0.4)" }}>
              {privChat.foto
                ? <img src={privChat.foto} alt="" style={{ width:"100%", height:"100%", objectFit:"cover", borderRadius:"50%" }} />
                : (privChat.nombre||"U").charAt(0).toUpperCase()
              }
            </div>
            <span style={{ fontSize:"0.84rem", fontWeight:700, flex:1, color:"#fff" }}>{privChat.nombre||"Usuario"}</span>
            <div style={{ display:"flex", gap:4 }}>
              <button onClick={() => alert("Próximamente")} style={{ background:"rgba(255,255,255,0.2)", border:"1px solid rgba(255,255,255,0.3)", color:"#fff", borderRadius:7, padding:"4px 8px", fontSize:"0.76rem", cursor:"pointer" }}>📹</button>
              <button onClick={() => alert("Próximamente")} style={{ background:"rgba(255,255,255,0.2)", border:"1px solid rgba(255,255,255,0.3)", color:"#fff", borderRadius:7, padding:"4px 8px", fontSize:"0.76rem", cursor:"pointer" }}>📞</button>
              <button onClick={() => setPrivChat(null)} style={{ background:"rgba(255,255,255,0.2)", border:"1px solid rgba(255,255,255,0.3)", color:"#fff", borderRadius:7, padding:"4px 8px", fontSize:"0.76rem", cursor:"pointer" }}>✕</button>
            </div>
          </div>
          <div style={{ height:240, overflowY:"auto", padding:12, display:"flex", flexDirection:"column", gap:8, background:"#f7faf8" }}>
            {privMsgs.length===0 && (
              <div style={{ textAlign:"center", color:"#8aa898", fontSize:"0.75rem", padding:20 }}>Di hola 👋</div>
            )}
            {privMsgs.map(m => {
              const yo = m.uid===user.uid;
              return (
                <div key={m.id} style={{ display:"flex", flexDirection:"column", alignItems:yo?"flex-end":"flex-start" }}>
                  <div style={{ maxWidth:"82%", padding:"8px 12px", borderRadius:yo?"14px 14px 3px 14px":"14px 14px 14px 3px", background:yo?"linear-gradient(135deg,#1a6b3a,#28a85a)":"#fff", color:yo?"#fff":"#0f2018", fontSize:"0.79rem", lineHeight:1.45, border:yo?"none":"1px solid #eef5f1" }}>
                    {m.texto}
                  </div>
                  <span style={{ fontSize:"0.57rem", color:"#8aa898", marginTop:3 }}>{formatTime(m.timestamp)}</span>
                </div>
              );
            })}
          </div>
          <div style={{ padding:"9px 10px", borderTop:"1px solid #eef5f1", display:"flex", alignItems:"center", gap:6, background:"#fff" }}>
            <textarea
              value={privInput}
              onChange={e => setPrivInput(e.target.value)}
              onKeyDown={e => { if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();enviarPrivado();} }}
              placeholder="Mensaje privado..."
              rows={1}
              style={{ flex:1, border:"1.5px solid #eef5f1", borderRadius:12, padding:"6px 12px", fontSize:"0.79rem", outline:"none", background:"#f7faf8", color:"#0f2018", fontFamily:"'DM Sans',sans-serif", resize:"none" }}
              onFocus={e => e.target.style.borderColor="#28a85a"}
              onBlur={e => e.target.style.borderColor="#eef5f1"}
            />
            <button onClick={enviarPrivado} style={{ background:"linear-gradient(135deg,#28a85a,#1a6b3a)", color:"#fff", border:"none", borderRadius:"50%", width:32, height:32, cursor:"pointer", fontSize:"0.8rem", flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center" }}>➤</button>
          </div>
        </div>
      )}
    </div>
  );
}