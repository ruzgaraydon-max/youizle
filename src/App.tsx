
import React, { useState } from "react";

const videolar = [
  { baslik: "Önceki Video", videoId: "yWYaYu6ZOIA", kanal: "Eski Videolar" },

  { baslik: "DS_187 Video 1", videoId: "EZgePsBQMAM", kanal: "DS_187" },
  { baslik: "DS_187 Video 2", videoId: "xhaV1rFaHjM", kanal: "DS_187" },
  { baslik: "DS_187 Video 3", videoId: "t9QvsLGMrJY", kanal: "DS_187" },
  { baslik: "DS_187 Video 4", videoId: "wpRY4tsHeog", kanal: "DS_187" },
  { baslik: "DS_187 Video 5", videoId: "G3CJtYVa_lY", kanal: "DS_187" },
  { baslik: "DS_187 Video 6", videoId: "EMxHxVl--X0", kanal: "DS_187" },
  { baslik: "DS_187 Video 7", videoId: "FRfuJfLjOVg", kanal: "DS_187" },
  { baslik: "DS_187 Video 8", videoId: "WWnkmDt6oV0", kanal: "DS_187" },
  { baslik: "DS_187 Video 9", videoId: "Z3ZkxrzPo5M", kanal: "DS_187" },
  { baslik: "DS_187 Video 10", videoId: "uZ-s_Cqtxts", kanal: "DS_187" },

  { baslik: "Hawk Pawk Video 1", videoId: "sYAt-8-YbAA", kanal: "Hawk Pawk" },
  { baslik: "Hawk Pawk Video 2", videoId: "cBfiYXTFaX8", kanal: "Hawk Pawk" },
  { baslik: "Hawk Pawk Video 3", videoId: "7-ptPfBOY6A", kanal: "Hawk Pawk" },
  { baslik: "Hawk Pawk Video 4", videoId: "VXIzou1YVQE", kanal: "Hawk Pawk" },
  { baslik: "Hawk Pawk Video 5", videoId: "gODkmHfsm0I", kanal: "Hawk Pawk" },
  { baslik: "Hawk Pawk Video 6", videoId: "K6iLH6o4ZFU", kanal: "Hawk Pawk" },
  { baslik: "Hawk Pawk Video 7", videoId: "lCDKG7Hb_F8", kanal: "Hawk Pawk" },
  { baslik: "Hawk Pawk Video 8", videoId: "Su9owofZ2Os", kanal: "Hawk Pawk" },
  { baslik: "Hawk Pawk Video 9", videoId: "p--9ugYLkMM", kanal: "Hawk Pawk" },
  { baslik: "Hawk Pawk Video 10", videoId: "FWgh07dkR0k", kanal: "Hawk Pawk" },

  { baslik: "Kayzer Turco Video 1", videoId: "P62C-V_D5so", kanal: "Kayzer Turco" },
  { baslik: "Kayzer Turco Video 2", videoId: "Sd7BMlH7FCM", kanal: "Kayzer Turco" },
  { baslik: "Kayzer Turco Video 3", videoId: "swAC3ta8jws", kanal: "Kayzer Turco" },
  { baslik: "Kayzer Turco Video 4", videoId: "dcOKrW7h6f4", kanal: "Kayzer Turco" },
  { baslik: "Kayzer Turco Video 5", videoId: "-3b56LO-DLY", kanal: "Kayzer Turco" },
  { baslik: "Kayzer Turco Video 6", videoId: "60EyiATIAT4", kanal: "Kayzer Turco" },
  { baslik: "Kayzer Turco Video 7", videoId: "fhGRN7m6Ibk", kanal: "Kayzer Turco" },
  { baslik: "Kayzer Turco Video 8", videoId: "lJlrmWebDOU", kanal: "Kayzer Turco" },
  { baslik: "Kayzer Turco Video 9", videoId: "0mH8gfeTfNQ", kanal: "Kayzer Turco" },
  { baslik: "Kayzer Turco Video 10", videoId: "ZMEYXaONiZI", kanal: "Kayzer Turco" },
];

export default function App() {
  const [basladi, setBasladi] = useState(false);
  const [secili, setSecili] = useState(videolar[0]);
  const [arama, setArama] = useState("");
  const [kanal, setKanal] = useState("Tümü");

  const kanallar = [
    "Tümü",
    "DS_187",
    "Hawk Pawk",
    "Kayzer Turco",
    "Eski Videolar",
  ];

  const filtreli = videolar.filter((video) => {
    const kanalUygun = kanal === "Tümü" || video.kanal === kanal;
    const aramaUygun = video.baslik
      .toLowerCase()
      .includes(arama.toLowerCase());

    return kanalUygun && aramaUygun;
  });

  if (!basladi) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background:
            "radial-gradient(circle at top, #29202b 0%, #101116 55%, #08090d 100%)",
          color: "white",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "25px",
          boxSizing: "border-box",
          fontFamily: "Arial, sans-serif",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: "65px", marginBottom: "12px" }}>▶</div>

        <h1
          style={{
            fontSize: "48px",
            color: "#ff4545",
            margin: "0 0 12px",
            letterSpacing: "2px",
          }}
        >
          YOUİZLE
        </h1>

        <p style={{ color: "#ddd", fontSize: "18px" }}>
          Videoların dünyasına hoş geldin!
        </p>

        <p style={{ color: "#999", fontSize: "14px", marginBottom: "35px" }}>
          İzle, keşfet, eğlen!
        </p>

        <button
          onClick={() => setBasladi(true)}
          style={{
            background: "#ff4545",
            color: "white",
            border: "none",
            borderRadius: "30px",
            padding: "16px 55px",
            fontSize: "18px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 5px 25px #ff454566",
          }}
        >
          BAŞLA ▶
        </button>

        <p style={{ color: "#666", fontSize: "12px", marginTop: "55px" }}>
          Kişisel video platformun
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        background: "#101116",
        color: "white",
        minHeight: "100vh",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ color: "#ff4545" }}>▶ YOUİZLE</h1>
      <p>Kişisel video platformun</p>

      <button
        onClick={() => setBasladi(false)}
        style={{
          background: "#252833",
          color: "white",
          border: 0,
          borderRadius: "10px",
          padding: "10px 15px",
          marginBottom: "15px",
        }}
      >
        ← Ana sayfa
      </button>

      <input
        value={arama}
        onChange={(e) => setArama(e.target.value)}
        placeholder="Video ara..."
        style={{
          width: "100%",
          padding: "13px",
          boxSizing: "border-box",
          borderRadius: "10px",
          border: "1px solid #444",
          background: "#252833",
          color: "white",
          marginBottom: "15px",
        }}
      />

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          marginBottom: "20px",
        }}
      >
        {kanallar.map((ad) => (
          <button
            key={ad}
            onClick={() => setKanal(ad)}
            style={{
              padding: "10px 13px",
              border: 0,
              borderRadius: "20px",
              background: kanal === ad ? "#ff4545" : "#252833",
              color: "white",
            }}
          >
            {ad}
          </button>
        ))}
      </div>

      <h2>{secili.baslik}</h2>
      <p style={{ color: "#aaa" }}>{secili.kanal}</p>

      <iframe
        key={secili.videoId}
        width="100%"
        height="230"
        src={`https://www.youtube.com/embed/${secili.videoId}`}
        title={secili.baslik}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        style={{ border: 0, borderRadius: "12px" }}
      />

      <h2>Videolar ({filtreli.length})</h2>

      {filtreli.map((video) => (
        <button
          key={video.videoId}
          onClick={() => setSecili(video)}
          style={{
            display: "block",
            width: "100%",
            padding: "16px",
            margin: "10px 0",
            background:
              secili.videoId === video.videoId ? "#383d4b" : "#252833",
            color: "white",
            border: 0,
            borderRadius: "10px",
            textAlign: "left",
            cursor: "pointer",
          }}
        >
          ▶ {video.baslik}
          <span
            style={{
              display: "block",
              color: "#aaa",
              marginTop: "5px",
            }}
          >
            {video.kanal}
          </span>
        </button>
      ))}
    </div>
  );
}
