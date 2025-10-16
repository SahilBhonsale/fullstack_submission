import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Row from "./components/Row";
import TrailerModal from "./components/TrailerModal";
import { fetchRows, fetchRandomBanner, fetchVideoKey } from "./api/tmdb";
import type { TMDBItem } from "./types/tmdb";

function App() {
  const [rows, setRows] = useState<Record<string, TMDBItem[]>>({});
  const [banner, setBanner] = useState<TMDBItem | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalKey, setModalKey] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      setRows(await fetchRows());
      setBanner(await fetchRandomBanner());
    })();
  }, []);

  const openTrailer = async (item: TMDBItem) => {
    const mediaType =
      item.media_type === "movie" || item.title ? "movie" : "tv";
    const key = await fetchVideoKey(mediaType, item.id);
    setModalKey(key);
    setModalOpen(true);
  };

  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />
      <main className="pt-20">
        <Banner item={banner} onPlay={() => banner && openTrailer(banner)} />
        <div className="max-w-6xl mx-auto px-4">
          {Object.entries(rows).map(([key, items]) => (
            <Row
              key={key}
              title={key.replace("_", " ").toUpperCase()}
              items={items}
              onOpen={openTrailer}
            />
          ))}
        </div>
      </main>

      <TrailerModal
        open={modalOpen}
        youtubeKey={modalKey}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

export default App;
