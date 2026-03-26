 const eventos = [
  { emoji:"🎭", bg:"#fff7e6", tag:"na", tagLabel:"Festival", title:"Festival de Teatro Internacional Florencia", fecha:"📅 15-20 Oct 2025" },
  { emoji:"🌾", bg:"#e8f5ee", tag:"vd", tagLabel:"Feria", title:"Feria del Cacao Caquetano", fecha:"📅 8 Nov 2025" },
  { emoji:"⚽", bg:"#e8f0ff", tag:"az", tagLabel:"Deportes", title:"Final Regional de Fútbol", fecha:"📅 2 Nov 2025" },
  { emoji:"🎶", bg:"#fff0f5", tag:"ro", tagLabel:"Música", title:"Noche de Llaneras — San Vicente", fecha:"📅 28 Sep 2025" },
];

export default function Eventos() {
  return (
    <div style={{ padding:22, maxWidth:1100, margin:"0 auto" }}>
      <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"1.15rem", fontWeight:800, color:"#0f2018", marginBottom:18 }}>
        🎉 Eventos en el Caquetá
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:14 }}>
        {eventos.map((e,i) => (
          <div key={i} style={{ background:"#fff", border:"1px solid #eef5f1", borderRadius:16, overflow:"hidden", cursor:"pointer", boxShadow:"0 2px 12px rgba(0,0,0,0.06)", transition:"all 0.3s" }}
            onMouseOver={el => { el.currentTarget.style.transform="scale(1.04) translateY(-4px)"; el.currentTarget.style.boxShadow="0 8px 32px rgba(0,0,0,0.1)"; el.currentTarget.style.borderColor="rgba(26,107,58,0.16)"; }}
            onMouseOut={el => { el.currentTarget.style.transform="none"; el.currentTarget.style.boxShadow="0 2px 12px rgba(0,0,0,0.06)"; el.currentTarget.style.borderColor="#eef5f1"; }}
          >
            <div style={{ height:100, background:e.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"2.5rem" }}>{e.emoji}</div>
            <div style={{ padding:13 }}>
              <span className={`h-tag ${e.tag}`}>{e.tagLabel}</span>
              <div style={{ fontSize:"0.82rem", fontWeight:600, color:"#0f2018", lineHeight:1.35, margin:"5px 0" }}>{e.title}</div>
              <div style={{ fontSize:"0.66rem", color:"#8aa898", marginTop:4 }}>{e.fecha}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
