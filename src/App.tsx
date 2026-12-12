
import React from "react";

export default function App() {
  const kanallar = [
    {
      isim: "DS_187",
      adres: "https://www.youtube.com/@DS_187",
    },
    {
      isim: "Hawk Pawk",
      adres: "https://www.youtube.com/@hawkpawk2571",
    },
    {
      isim: "Kayzer Turco",
      adres: "https://www.youtube.com/@kayzerturco",
    },
  ];

  return (
    <div style={{
      background: "#101116",
      color: "white",
      minHeight: "100vh",
      fontFamily: "Arial",
      padding: "20px"
    }}>
      <h1 style={{ color: "#ff4545" }}>▶ YOUİZLE</h1>
      <h2>Kanalların</h2>

      {kanallar.map((kanal) => (
        <a
          key={kanal.isim}
          href={kanal.adres}
          target="_blank"
          rel="noreferrer"
          style={{
            display: "block",
            padding: "16px",
            margin: "10px 0",
            background: "#252833",
            color: "white",
            borderRadius: "12px",
            textDecoration: "none"
          }}
        >
          ▶ {kanal.isim}
        </a>
      ))}

      <h2>Video ara</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const input = e.currentTarget.elements.namedItem("arama") as HTMLInputElement;
          if (input.value.trim()) {
            window.open(
              "https://www.youtube.com/results?search_query=" +
              encodeURIComponent(input.value),
              "_blank"
            );
          }
        }}
      >
        <input
          name="arama"
          placeholder="Video ara..."
          style={{ padding: "12px", borderRadius: "8px" }}
        />
        <button style={{ padding: "12px", marginLeft: "8px" }}>
          Ara
        </button>
      </form>
    </div>
  );
}
