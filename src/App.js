import { useState, useEffect } from "react";
import { auth, db } from "./firebase/config";
import { onAuthStateChanged } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Topbar from "./components/Topbar";
import Login from "./pages/Login";
import Inicio from "./pages/Inicio";
import Chat from "./pages/Chat";
import Noticias from "./pages/Noticias";
import Publicidad from "./pages/Publicidad";
import Eventos from "./pages/Eventos";

import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (u) {
        setUser(u);
        await setDoc(doc(db, "presencia", u.uid), {
          nombre: u.displayName || "Usuario",
          foto: u.photoURL || "",
          online: true,
          ts: serverTimestamp(),
        }, { merge: true });
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  if (loading) {
    return (
      <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#fff"}}>
        <div className="spin"></div>
      </div>
    );
  }

  if (!user) return <Login />;

  return (
    <BrowserRouter>
      <Topbar user={user} />
      <Routes>
        <Route path="/" element={<Inicio user={user} />} />
        <Route path="/chat" element={<Chat user={user} />} />
        <Route path="/noticias" element={<Noticias />} />
        <Route path="/publicidad" element={<Publicidad />} />
        <Route path="/eventos" element={<Eventos />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;