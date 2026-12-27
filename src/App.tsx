
import React, { useEffect, useState } from "react";

type Video = {
  baslik: string;
  videoId: string;
  kanal: string;
  shorts: boolean;
};

type Kanal = {
  isim: string;
  id: string;
};

const videolar: Video[] = [
  { baslik: "Önceki Video", videoId: "yWYaYu6ZOIA", kanal: "Eski Videolar", shorts: false },

  { baslik: "DS_187 Video 1", videoId: "EZgePsBQMAM", kanal: "DS_187", shorts: false },
  { baslik: "DS_187 Video 2", videoId: "xhaV1rFaHjM", kanal: "DS_187", shorts: false },
  { baslik: "DS_187 Video 3", videoId: "t9QvsLGMrJY", kanal: "DS_187", shorts: false },
  { baslik: "DS_187 Video 4", videoId: "wpRY4tsHeog", kanal: "DS_187", shorts: false },
  { baslik: "DS_187 Video 5", videoId: "G3CJtYVa_lY", kanal: "DS_187", shorts: false },
  { baslik: "DS_187 Video 6", videoId: "EMxHxVl--X0", kanal: "DS_187", shorts: false },
  { baslik: "DS_187 Video 7", videoId: "FRfuJfLjOVg", kanal: "DS_187", shorts: false },
  { baslik: "DS_187 Video 8", videoId: "WWnkmDt6oV0", kanal: "DS_187", shorts: false },
  { baslik: "DS_187 Video 9", videoId: "Z3ZkxrzPo5M", kanal: "DS_187", shorts: false },
  { baslik: "DS_187 Video 10", videoId: "uZ-s_Cqtxts", kanal: "DS_187", shorts: false },

  { baslik: "Hawk Pawk Video 1", videoId: "sYAt-8-YbAA", kanal: "Hawk Pawk", shorts: false },
  { baslik: "Hawk Pawk Video 2", videoId: "cBfiYXTFaX8", kanal: "Hawk Pawk", shorts: false },
  { baslik: "Hawk Pawk Video 3", videoId: "7-ptPfBOY6A", kanal: "Hawk Pawk", shorts: false },
  { baslik: "Hawk Pawk Video 4", videoId: "VXIzou1YVQE", kanal: "Hawk Pawk", shorts: false },
  { baslik: "Hawk Pawk Video 5", videoId: "gODkmHfsm0I", kanal: "Hawk Pawk", shorts: false },
  { baslik: "Hawk Pawk Video 6", videoId: "K6iLH6o4ZFU", kanal: "Hawk Pawk", shorts: false },
  { baslik: "Hawk Pawk Video 7", videoId: "lCDKG7Hb_F8", kanal: "Hawk Pawk", shorts: false },
  { baslik: "Hawk Pawk Video 8", videoId: "Su9owofZ2Os", kanal: "Hawk Pawk", shorts: false },
  { baslik: "Hawk Pawk Video 9", videoId: "p--9ugYLkMM", kanal: "Hawk Pawk", shorts: false },
  { baslik: "Hawk Pawk Video 10", videoId: "FWgh07dkR0k", kanal: "Hawk Pawk", shorts: false },

  { baslik: "Kayzer Turco Video 1", videoId: "P62C-V_D5so", kanal: "Kayzer Turco", shorts: false },
  { baslik: "Kayzer Turco Video 2", videoId: "Sd7BMlH7FCM", kanal: "Kayzer Turco", shorts: false },
  { baslik: "Kayzer Turco Video 3", videoId: "swAC3ta8jws", kanal: "Kayzer Turco", shorts: false },
  { baslik: "Kayzer Turco Video 4", videoId: "dcOKrW7h6f4", kanal: "Kayzer Turco", shorts: false },
  { baslik: "Kayzer Turco Video 5", videoId: "-3b56LO-DLY", kanal: "Kayzer Turco", shorts: false },
  { baslik: "Kayzer Turco Video 6", videoId: "60EyiATIAT4", kanal: "Kayzer Turco", shorts: false },
  { baslik: "Kayzer Turco Video 7", videoId: "fhGRN7m6Ibk", kanal: "Kayzer Turco", shorts: false },
  { baslik: "Kayzer Turco Video 8", videoId: "lJlrmWebDOU", kanal: "Kayzer Turco", shorts: false },
  { baslik: "Kayzer Turco Video 9", videoId: "0mH8gfeTfNQ", kanal: "Kayzer Turco", shorts: false },
  { baslik: "Kayzer Turco Video 10", videoId: "ZMEYXaONiZI", kanal: "Kayzer Turco", shorts: false },
];

const beslemeKanallari: Kanal[] = [
  { isim: "Aykut Elmas", id: "UChl3BrpDgvd6md3x9C-5OGw" },
  { isim: "Reddit Zamanı", id: "UC_jC8ISjC1ISI0Or5yRlLPg" },
];

export default function App() {
  const [otomatikVideolar, setOtomatikVideolar] = useState<Video[]>([]);
  const [seciliVideo, setSeciliVideo] = useState<Video>(videolar[0]);
  const [arama, setArama] = useState("");
  const [sekme, setSekme] = useState("Uzun Videolar");
  const [yukleniyor, setYukleniyor] = useState(false);
  const [hata, setHata] = useState("");
  const [acilis, setAcilis] = useState(true);

  useEffect(() => {
    const zaman = setTimeout(() => setAcilis(false), 5000);
    return () => clearTimeout(zaman);
  }, []);

  async function beslemeyiYenile() {
    setYukleniyor(true);
    setHata("");

    try {
      const tumVideolar: Video[] = [];

      for (const kanal of beslemeKanallari) {
        const rss = `https://www.youtube.com/feeds/videos.xml?channel_id=${kanal.id}`;
        const adres =
          "https://api.rss2json.com/v1/api.json?rss_url=" +
          encodeURIComponent(rss);

        const cevap = await fetch(adres);
        if (!cevap.ok) throw new Error("Besleme sunucusuna ulaşılamadı.");

        const veri = await cevap.json();
        if (veri.status !== "ok") throw new Error("Kanal beslemesi okunamadı.");

        for (const video of veri.items || []) {
          const guid = String(video.guid || "");
          const link = String(video.link || "");

          const guidEslesme = guid.match(/yt:video:([a-zA-Z0-9_-]{11})/);
          const linkEslesme = link.match(
            /(?:[?&]v=|youtu\.be\/|\/shorts\/)([a-zA-Z0-9_-]{11})/
          );

          const videoId = guidEslesme?.[1] || linkEslesme?.[1];
          if (!videoId) continue;

          const shorts = link.includes("/shorts/");

          tumVideolar.push({
            baslik: video.title || "Yeni video",
            videoId,
            kanal: kanal.isim,
            shorts,
          });
        }
      }

      setOtomatikVideolar(tumVideolar);

      if (tumVideolar.length === 0) {
        setHata("Besleme yanıt verdi ama video kimlikleri okunamadı.");
      }
    } catch (error) {
      console.error(error);
      setHata("Videolar şu anda alınamadı. Biraz sonra tekrar dene.");
    } finally {
      setYukleniyor(false);
    }
  }

  useEffect(() => {
    void beslemeyiYenile();
    const zaman = setInterval(() => void beslemeyiYenile(), 15 * 60 * 1000);
    return () => clearInterval(zaman);
  }, []);

  const tumVideolar = [...otomatikVideolar, ...videolar];

  const uzunVideolar = tumVideolar.filter((v) => !v.shorts);
  const shortsVideolar = tumVideolar.filter((v) => v.shorts);

  const gorunenVideolar = (sekme === "Shorts" ? shortsVideolar : uzunVideolar)
    .filter((v) =>
      `${v.baslik} ${v.kanal}`.toLocaleLowerCase("tr").includes(arama.toLocaleLowerCase("tr"))
    );

  if (acilis) {
    return (
      <div style={styles.acilis}>
        <h1 style={styles.logo}>YOUİZLE</h1>
        <p>VİDEOLARIN DÜNYASI</p>
      </div>
    );
  }

  return (
    <div style={styles.sayfa}>
      <header style={styles.header}>
        <h1 style={styles.logoKucuk}>YOUİZLE</h1>
        <input
          style={styles.arama}
          placeholder="Video veya kanal ara..."
          value={arama}
          onChange={(e) => setArama(e.target.value)}
        />
      </header>

      <nav style={styles.sekmeler}>
        <button style={sekme === "Uzun Videolar" ? styles.aktif : styles.buton}
          onClick={() => setSekme("Uzun Videolar")}>
          Uzun Videolar
        </button>
        <button style={sekme === "Shorts" ? styles.aktif : styles.buton}
          onClick={() => setSekme("Shorts")}>
          Shorts
        </button>
      </nav>

      <main style={styles.ana}>
        {sekme === "Uzun Videolar" && (
          <>
            <h2>{seciliVideo.baslik}</h2>
            <div style={styles.oynatici}>
              <iframe
                key={seciliVideo.videoId}
                src={`https://www.youtube.com/embed/${seciliVideo.videoId}`}
                title={seciliVideo.baslik}
                allowFullScreen
                style={styles.iframe}
              />
            </div>
            <p style={styles.kanalAdi}>{seciliVideo.kanal}</p>
          </>
        )}

        <div style={styles.besleme}>
          <strong>Otomatik videolar: {otomatikVideolar.length}</strong>
          <button style={styles.yenile} onClick={beslemeyiYenile} disabled={yukleniyor}>
            {yukleniyor ? "Yükleniyor..." : "↻ Yenile"}
          </button>
        </div>

        {hata && <p style={styles.hata}>{hata}</p>}

        <h2>{sekme}</h2>
        {sekme === "Shorts" && (
          <p style={styles.aciklama}>Shorts olarak algılanan otomatik videolar burada görünür.</p>
        )}

        <div style={styles.liste}>
          {gorunenVideolar.map((video) => (
            <button
              key={`${video.kanal}-${video.videoId}`}
              style={styles.video}
              onClick={() => {
                setSeciliVideo(video);
                if (video.shorts) setSekme("Shorts");
                else setSekme("Uzun Videolar");
              }}
            >
              <img
                src={`https://img.youtube.com/vi/${video.videoId}/mqdefault.jpg`}
                alt=""
                style={styles.kapak}
              />
              <div>
                <strong>{video.baslik}</strong>
                <p style={styles.aciklama}>{video.kanal}</p>
              </div>
            </button>
          ))}
        </div>

        {gorunenVideolar.length === 0 && (
          <p>Bu bölümde henüz video bulunamadı.</p>
        )}
      </main>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  acilis: {
    minHeight: "100vh", background: "#080808", color: "white",
    display: "flex", flexDirection: "column", alignItems: "center",
    justifyContent: "center",
  },
  logo: { fontSize: 48, fontWeight: 900, color: "#ff3030" },
  sayfa: { minHeight: "100vh", background: "#111", color: "white", fontFamily: "Arial, sans-serif" },
  header: { padding: 15, display: "flex", alignItems: "center", gap: 15, flexWrap: "wrap", background: "#191919" },
  logoKucuk: { color: "#ff3030", margin: 0, fontSize: 25 },
  arama: { flex: 1, minWidth: 180, padding: 12, borderRadius: 20, border: "1px solid #444", background: "#292929", color: "white" },
  sekmeler: { display: "flex", gap: 10, padding: 12, background: "#191919" },
  buton: { padding: "10px 16px", border: 0, borderRadius: 20, background: "#333", color: "white" },
  aktif: { padding: "10px 16px", border: 0, borderRadius: 20, background: "#ff3030", color: "white" },
  ana: { maxWidth: 900, margin: "auto", padding: 15 },
  oynatici: { width: "100%", aspectRatio: "16 / 9", background: "black" },
  iframe: { width: "100%", height: "100%", border: 0 },
  kanalAdi: { color: "#bbb" },
  besleme: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap", padding: 14, marginTop: 20, background: "#222", borderRadius: 12 },
  yenile: { padding: "10px 15px", background: "#ff3030", color: "white", border: 0, borderRadius: 8 },
  hata: { color: "#ff7777", padding: 8 },
  liste: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12 },
  video: { display: "flex", alignItems: "center", gap: 10, textAlign: "left", padding: 10, background: "#222", color: "white", border: "1px solid #333", borderRadius: 10, cursor: "pointer" },
  kapak: { width: 120, borderRadius: 7 },
  aciklama: { color: "#aaa", fontSize: 13, margin: "5px 0" },
};
