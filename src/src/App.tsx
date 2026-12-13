
import React, { useState } from "react";

const videolar = [
  {
    baslik: "Eklenen YouTube Videosu",
    videoId: "yWYaYu6ZOIA",
    kanal: "YouTube",
  },
];

export default function App() {
  const [secili, setSecili] = useState(videolar[0]);

  return (
    <div style={{
      background: "#101116",
      color: "white",
      minHeight: "100vh",
      padding: "20px",
      fontFamily: "Arial"
    }}>
      <h1 style={{ color: "#ff4545" }}>▶ YOUİZLE</h1>
      <p>Video izleme platformu</p>

      <div style={{
        background: "#252833",
        padding: "12px",
        borderRadius: "12px"
      }}>
        <h2>{secili.baslik}</h2>

        <iframe
          width="100%"
          height="230"
          src={`https://www.youtube.com/embed/${secili.videoId}`}
          title={secili.baslik}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          style={{ border: 0, borderRadius: "10px" }}
        />
      </div>

      <h2>Videolar</h2>

      {videolar.map((video) => (
        <button
          key={video.videoId}
          onClick={() => setSecili(video)}
          style={{
            display: "block",
            width: "100%",
            padding: "16px",
            margin: "10px 0",
            background: "#252833",
            color: "white",
            border: 0,
            borderRadius: "10px",
            textAlign: "left"
          }}
        >
          ▶ {video.baslik}
        </button>
      ))}
    </div>
  );
}
