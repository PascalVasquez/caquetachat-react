  const negocios = [
  { emoji:"🛒", bg:"#fff7e6", tipo:"Mercado", nombre:"Mercado Caquetá Fresco", desc:"Frutas y verduras a precios del campo." },
  { emoji:"🏠", bg:"#e8f5ee", tipo:"Finca Raíz", nombre:"Inmobiliaria Amazonia", desc:"Lotes, fincas y casas." },
  { emoji:"🚌", bg:"#e8f0ff", tipo:"Transporte", nombre:"Transportes del Sur", desc:"Rutas desde Florencia." },
  { emoji:"🍽️", bg:"#fff0f5", tipo:"Restaurante", nombre:"Sabor Amazónico", desc:"Gastronomía típica caquetana." },
  { emoji:"💻", bg:"#f3f0ff", tipo:"Tecnología", nombre:"TechCaquetá", desc:"Reparación de equipos." },
  { emoji:"🌿", bg:"#e8f5ee", tipo:"Turismo", nombre:"Ecoturismo Caguán", desc:"Tours por la selva amazónica." },
];

export default function Publicidad() {
  return (
    <div style={{ padding:22, maxWidth:1100, margin:"0 auto" }}>
      <div style={{ background:"#e8f5ee", border:"1px solid rgba(26,107,58,0.16)", borderRadius:16, padding:16, marginBottom:18, display:"flex", alignItems:"center", gap:14, flexWrap:"wrap" }}>
        <div style={{ fontSize:"2rem" }}>📢</div>
        <div>
          <div style={{ fontSize:"0.92rem", fontWeight:700, color:"#1a6b3a" }}>¿Tienes un negocio en el Caquetá?</div>
          <div style={{ fontSize:"0.73rem", color:"#5a7a65" }}>Llega a miles de usuarios de tu región</div>
        </div>
        <button style={{ background:"#1a6b3a", color:"#fff", border:"none", borderRadius:20, padding:"9px 20px", fontSize:"0.78rem", fontWeight:700, cursor:"pointer", marginLeft:"auto" }}>
          Publicar aviso
        </button>
      </div>
      <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"1.15rem", fontWeight:800, color:"#0f2018", marginBottom:18 }}>
        🛒 Directorio comercial
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:14 }}>
        {negocios.map((n,i) => (
          <div key={i} style={{ background:"#fff", border:"1px solid #fde8c8", borderRadius:16, overflow:"hidden", cursor:"pointer", boxShadow:"0 2px 12px rgba(0,0,0,0.06)", transition:"all 0.3s" }}
            onMouseOver={e => { e.currentTarget.style.transform="scale(1.04) translateY(-3px)"; e.currentTarget.style.borderColor="#f5b94a"; }}
            onMouseOut={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.borderColor="#fde8c8"; }}
          >
            <div style={{ height:90, background:n.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"2.3rem" }}>{n.emoji}</div>
            <div style={{ padding:13 }}>
              <div style={{ fontSize:"0.61rem", fontWeight:700, color:"#b45309", textTransform:"uppercase", letterSpacing:"0.06em" }}>{n.tipo}</div>
              <div style={{ fontSize:"0.84rem", fontWeight:700, color:"#0f2018", margin:"3px 0" }}>{n.nombre}</div>
              <div style={{ fontSize:"0.71rem", color:"#5a7a65", lineHeight:1.4 }}>{n.desc}</div>
              <button style={{ background:"#f5a623", color:"#fff", border:"none", borderRadius:20, padding:"6px 15px", fontSize:"0.71rem", fontWeight:700, marginTop:9, cursor:"pointer" }}>Ver más</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
