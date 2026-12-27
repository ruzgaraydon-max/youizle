
import React, { useEffect, useState } from "react";

type Video = {
  baslik: string;
  videoId: string;
  kanal: string;
};

const videolar: Video[] = [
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

const beslemeKanallari = [
  {
    isim: "Aykut Elmas",
    id: "UChl3BrpDgvd6md3x9C-5OGw",
  },
  {
    isim: "Reddit Zamanı",
    id: "UC_jC8ISjC1ISI0Or5yRlLPg",
  },
];

const shorts: { baslik: string; videoId: string }[] = [];

export default function App() {
  const [acilis, setAcilis] = useState(true);
  const [sekme, setSekme] = useState("Uzun Videolar");
  const [shortIndex, setShortIndex] = useState(0);
  const [secili, setSecili] = useState<Video>(videolar[0]);
  const [arama, setArama] = useState("");
  const [kanal, setKanal] = useState("Tümü");

  const [dinamikVideolar, setDinamikVideolar] = useState<Video[]>([]);
  const [yukleniyor, setYukleniyor] = useState(false);
  const [beslemeHatasi, setBeslemeHatasi] = useState("");

  useEffect(() => {
    const zamanlayici = window.setTimeout(() => {
      setAcilis(false);
    }, 5000);

    return () => window.clearTimeout(zamanlayici);
  }, []);

  async function beslemeyiYenile() {
    setYukleniyor(true);
    setBeslemeHatasi("");

    const sonuclar = await Promise.allSettled(
      beslemeKanallari.map(async (kanalBilgi) => {
        const rss =
          `https://www.youtube.com/feeds/videos.xml?channel_id=${kanalBilgi.id}`;

        const adres =
          "https://api.rss2json.com/v1/api.json?rss_url=" +
          encodeURIComponent(rss);

        const cevap = await fetch(adres);

        if (!cevap.ok) {
          throw new Error("Besleme alınamadı");
        }

        const veri = await cevap.json();

        if (veri.status !== "ok") {
          throw new Error("Kanal beslemesi okunamadı");
        }

        return (veri.items || [])
          .map((video: any): Video | null => {
            const eslesme = String(video.link || "").match(/[?&]v=([^&]+)/);

            if (!eslesme) return null;

            return {
              baslik: video.title || "Yeni video",
              videoId: eslesme[1],
              kanal: kanalBilgi.isim,
            };
          })
          .filter((video: Video | null): video is Video => video !== null);
      })
    );

    const basarili = sonuclar
      .filter((sonuc) => sonuc.status === "fulfilled")
      .flatMap((sonuc) => sonuc.value);

    setDinamikVideolar(basarili);

    if (basarili.length === 0) {
      setBeslemeHatasi(
        "Yeni videolar şu anda alınamadı. Biraz sonra tekrar deneyebilirsin."
      );
    } else if (sonuclar.some((sonuc) => sonuc.status === "rejected")) {
      setBeslemeHatasi(
        "Kanallardan biri yüklenemedi. Diğer kanalın videoları gösteriliyor."
      );
    }

    setYukleniyor(false);
  }

  useEffect(() => {
    beslemeyiYenile();

    const yenileme = window.setInterval(
      beslemeyiYenile,
      15 * 60 * 1000
    );

    return () => window.clearInterval(yenileme);
  }, []);

  const tumVideolar = [...dinamikVideolar, ...videolar];

  const kanallar = [
    "Tümü",
    "DS_187",
    "Hawk Pawk",
    "Kayzer Turco",
    "Eski Videolar",
    "Aykut Elmas",
    "Reddit Zamanı",
  ];

  const filtreli = tumVideolar.filter((video) => {
    const kanalUygun = kanal === "Tümü" || video.kanal === kanal;
    const aramaUygun = video.baslik
      .toLowerCase()
      .includes(arama.toLowerCase());

    return kanalUygun && aramaUygun;
  });

  if (acilis) {
    return (
      <div style={{
        minHeight: "100vh",
        background: "#08090d",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
      }}>
        <style>{`
          @keyframes logoAnim {
            0% { opacity: 0; transform: scale(.5); }
            60% { opacity: 1; transform: scale(1.15); }
            100% { opacity: 1; transform: scale(1); }
          }
          @keyframes glow {
            0%, 100% { text-shadow: 0 0 10px #ff4545; }
            50% { text-shadow: 0 0 35px #ff4545, 0 0 60px #ff2020; }
          }
        `}</style>

        <div style={{
          fontSize: "65px",
          color: "#ff4545",
          animation: "logoAnim 2s ease forwards",
        }}>▶</div>

        <h1 style={{
          fontSize: "48px",
          color: "#ff4545",
          letterSpacing: "3px",
          animation: "logoAnim 2s ease forwards, glow 2s infinite",
        }}>YOUİZLE</h1>

        <p style={{ color: "#aaa", letterSpacing: "3px" }}>
          VİDEOLARIN DÜNYASI
        </p>
      </div>
    );
  }

  return (
    <div style={{
      background: "#101116",
      color: "white",
      minHeight: "100vh",
      padding: "20px",
      fontFamily: "Arial, sans-serif",
    }}>
      <h1 style={{ color: "#ff4545" }}>▶ YOUİZLE</h1>

      <div style={{
        display: "flex",
        gap: "10px",
        marginBottom: "20px",
      }}>
        {["Uzun Videolar", "Shorts"].map((ad) => (
          <button
            key={ad}
            onClick={() => setSekme(ad)}
            style={{
              flex: 1,
              padding: "13px",
              border: 0,
              borderRadius: "12px",
              background: sekme === ad ? "#ff4545" : "#252833",
              color: "white",
              fontWeight: "bold",
            }}
          >
            {ad === "Shorts" ? "📱 " : "▶️ "}{ad}
          </button>
        ))}
      </div>

      {sekme === "Shorts" ? (
        <div style={{
          maxWidth: "430px",
          margin: "0 auto",
          textAlign: "center",
        }}>
          {shorts.length === 0 ? (
            <div style={{
              background: "#252833",
              borderRadius: "15px",
              padding: "35px 20px",
              marginTop: "30px",
            }}>
              <div style={{ fontSize: "45px" }}>📱</div>
              <h2>YOUİZLE Shorts</h2>
              <p style={{ color: "#aaa" }}>
                Shorts videoları henüz eklenmedi.
              </p>
            </div>
          ) : (
            <>
              <div style={{
                height: "75vh",
                background: "#000",
                borderRadius: "15px",
                overflow: "hidden",
              }}>
                <iframe
                  key={shorts[shortIndex].videoId}
                  src={`https://www.youtube.com/embed/${shorts[shortIndex].videoId}?autoplay=1`}
                  title={shorts[shortIndex].baslik}
                  width="100%"
                  height="100%"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  style={{ border: 0 }}
                />
              </div>

              <h3>{shorts[shortIndex].baslik}</h3>

              <div style={{
                display: "flex",
                gap: "10px",
                justifyContent: "center",
              }}>
                <button
                  disabled={shortIndex === 0}
                  onClick={() => setShortIndex((i) => i - 1)}
                  style={{
                    padding: "12px 20px",
                    border: 0,
                    borderRadius: "10px",
                    background: "#252833",
                    color: "white",
                  }}
                >
                  ↑ Önceki
                </button>

                <button
                  disabled={shortIndex === shorts.length - 1}
                  onClick={() => setShortIndex((i) => i + 1)}
                  style={{
                    padding: "12px 20px",
                    border: 0,
                    borderRadius: "10px",
                    background: "#ff4545",
                    color: "white",
                  }}
                >
                  Sonraki ↓
                </button>
              </div>
            </>
          )}
        </div>
      ) : (
        <>
          <div style={{
            background: "#252833",
            borderRadius: "12px",
            padding: "14px",
            marginBottom: "18px",
          }}>
            <h3 style={{ marginTop: 0 }}>🔄 Otomatik kanal beslemesi</h3>
            <p style={{ color: "#aaa" }}>
              Aykut Elmas ve Reddit Zamanı kanallarının son yüklemeleri.
            </p>

            <button
              onClick={beslemeyiYenile}
              disabled={yukleniyor}
              style={{
                padding: "11px 16px",
                border: 0,
                borderRadius: "10px",
                background: "#ff4545",
                color: "white",
              }}
            >
              {yukleniyor ? "Yükleniyor..." : "↻ Beslemeyi yenile"}
            </button>

            <p style={{ color: "#aaa", fontSize: "13px" }}>
              Otomatik videolar: {dinamikVideolar.length}
            </p>

            {beslemeHatasi && (
              <p style={{ color: "#ffaaaa" }}>{beslemeHatasi}</p>
            )}
          </div>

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

          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            marginBottom: "20px",
          }}>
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
              key={video.kanal + video.videoId}
              onClick={() => setSecili(video)}
              style={{
                display: "block",
                width: "100%",
                padding: "16px",
                margin: "10px 0",
                background: secili.videoId === video.videoId
                  ? "#383d4b"
                  : "#252833",
                color: "white",
                border: 0,
                borderRadius: "10px",
                textAlign: "left",
              }}
            >
              ▶ {video.baslik}
              <span style={{
                display: "block",
                color: "#aaa",
                marginTop: "5px",
              }}>
                {video.kanal}
              </span>
            </button>
          ))}
        </>
      )}
    </div>
  );
}
