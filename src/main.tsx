
import React, { useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [arama, setArama] = useState("");
  const [video, setVideo] = useState("");
  const [videoId, setVideoId] = useState("");

  const kanallar = [
    { isim: "DS_187", adres: "https://www.youtube.com/@DS_187" },
    { isim: "Hawk Pawk", adres: "https://www.youtube.com/@hawkpawk2571" },
    { isim: "Kayzer Turco", adres: "https://www.youtube.com/@kayzerturco" }
  ];

  function videoAc() {
    const metin = video.trim();
    const eslesme = metin.match(
      /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/
    );
    const id = eslesme ? eslesme[1] : /^[\w-]{11}$/.test(metin) ? metin : "";

    if (id) setVideoId(id);
    else alert("Geçerli bir YouTube video bağlantısı veya video kodu gir.");
  }

  return (
    <div style={{ background: "#101116", color: "white", minHeight: "100vh", fontFamily: "Arial" }}>
      <header style={{ padding: 20, background: "#191b23", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ color: "#ff4545", margin: 0 }}>YOUİZLE</h1>
        <span>▶ Video Platformu</span>
      </header>

      <main style={{ maxWidth: 950, margin: "auto", padding: 20 }}>
        <h2>Ne izlemek istersin?</h2>

        <form onSubmit={e => { e.preventDefault(); if (arama.trim()) window.open("https://www.youtube.com/results?search_query=" + encodeURIComponent(arama), "_blank"); }}>
          <input value={arama} onChange={e => setArama(e.target.value)} placeholder="Video ara..." style={{ padding: 14, width: "70%", maxWidth: 500, borderRadius: 10, border: 0 }} />
          <button style={{ padding: 14, marginLeft: 8, background: "#ff4545", color: "white", border: 0, borderRadius: 10 }}>Ara</button>
        </form>

        <h2 style={{ marginTop: 35 }}>Kanallar</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {kanallar.map(k => (
            <a key={k.isim} href={k.adres} target="_blank" rel="noreferrer" style={{ background: "#252833", color: "white", padding: 16, borderRadius: 12, textDecoration: "none" }}>
              ▶ {k.isim}
            </a>
          ))}
        </div>

        <h2 style={{ marginTop: 35 }}>Video oynatıcı</h2>
        <p>YouTube video bağlantısını buraya yapıştır:</p>
        <input value={video} onChange={e => setVideo(e.target.value)} placeholder="YouTube video bağlantısı..." style={{ padding: 14, width: "70%", maxWidth: 500, borderRadius: 10, border: 0 }} />
        <button onClick={videoAc} style={{ padding: 14, marginLeft: 8, background: "#ff4545", color: "white", border: 0, borderRadius: 10 }}>Oynat</button>

        {videoId && (
          <div style={{ marginTop: 20, position: "relative", paddingBottom: "56.25%", height: 0 }}>
            <iframe
              src={`https://www.youtube.com/embed/${videoId}`}
              title="YOUİZLE video oynatıcı"
              allowFullScreen
              style={{ position: "absolute", width: "100%", height: "100%", border: 0, borderRadius: 12 }}
            />
          </div>
        )}

        <h2 style={{ marginTop: 35 }}>Keşfet</h2>
        {["Oyun", "Futbol", "Teknoloji", "Eğlence", "Hayvanlar", "Eğitim"].map(k => (
          <button key={k} onClick={() => window.open("https://www.youtube.com/results?search_query=" + encodeURIComponent(k), "_blank")} style={{ margin: 5, padding: 12, background: "#252833", color: "white", border: 0, borderRadius: 20 }}>
            {k}
          </button>
        ))}
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
