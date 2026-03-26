  const noticias = [
  { emoji:"🌿", bg:"#e8f5ee", tag:"vd", tagLabel:"Departamento", title:"Conectividad digital llega a 40 veredas rurales", time:"Hace 1 hora" },
  { emoji:"🐟", bg:"#e8f0ff", tag:"az", tagLabel:"Naturaleza", title:"Rescate masivo de tortugas en el río Caguán", time:"Hace 2 horas" },
  { emoji:"🎭", bg:"#fff0f5", tag:"ro", tagLabel:"Cultura", title:"Festival de teatro internacional en Florencia", time:"Hace 4 horas" },
  { emoji:"⚽", bg:"#fff7e6", tag:"na", tagLabel:"Deportes", title:"Caquetá FC clasifica a la final regional", time:"Ayer" },
  { emoji:"🌾", bg:"#e8f5ee", tag:"vd", tagLabel:"Economía", title:"Cacao caquetano conquista mercados europeos", time:"Ayer" },
  { emoji:"🏥", bg:"#f3f0ff", tag:"mo", tagLabel:"Salud", title:"Nueva unidad de salud en San Vicente", time:"Hace 2 días" },
];

export default function Noticias() {
  return (
    <div style={{ padding:22, maxWidth:1100, margin:"0 auto" }}>
      <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"1.15rem", fontWeight:800, color:"#0f2018", marginBottom:18 }}>
        📰 Noticias del Caquetá
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:14 }}>
        {noticias.map((n,i) => (
          <div key={i} style={{ background:"#fff", border:"1px solid #eef5f1", borderRadius:16, overflow:"hidden", cursor:"pointer", boxShadow:"0 2px 12px rgba(0,0,0,0.06)", transition:"all 0.3s" }}
            onMouseOver={e => { e.currentTarget.style.transform="scale(1.04) translateY(-4px)"; e.currentTarget.style.boxShadow="0 8px 32px rgba(0,0,0,0.1)"; e.currentTarget.style.borderColor="rgba(26,107,58,0.16)"; }}
            onMouseOut={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="0 2px 12px rgba(0,0,0,0.06)"; e.currentTarget.style.borderColor="#eef5f1"; }}
          >
            <div style={{ height:100, background:n.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"2.3rem" }}>{n.emoji}</div>
            <div style={{ padding:13 }}>
              <span className={`h-tag ${n.tag}`}>{n.tagLabel}</span>
              <div style={{ fontSize:"0.82rem", fontWeight:600, color:"#0f2018", lineHeight:1.35, margin:"5px 0" }}>{n.title}</div>
              <div style={{ fontSize:"0.66rem", color:"#8aa898", marginTop:4 }}>{n.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
