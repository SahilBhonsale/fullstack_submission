import type { TMDBItem } from "../types/tmdb";
import { imageUrl } from "../api/tmdb";

export default function Banner({
  item,
  onPlay,
}: {
  item: TMDBItem | null;
  onPlay: () => void;
}) {
  if (!item) return null;
  const title = item.title || item.name;

  return (
    <header
      className="relative h-[80vh] text-white flex items-end transition-all duration-700"
      style={{
        backgroundImage: `url(${imageUrl(
          item.backdrop_path ?? item.poster_path ?? "",
          "original"
        )})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

      <div className="relative z-10 p-8 md:p-16 space-y-5 max-w-3xl">
        <h1 className="text-5xl font-extrabold drop-shadow-lg">{title}</h1>
        <p className="text-gray-200 text-lg line-clamp-3">{item.overview}</p>
        <div className="flex gap-3">
          <button
            onClick={onPlay}
            className="bg-white text-black font-semibold px-6 py-2 rounded-md hover:bg-gray-300 transition"
          >
            ▶ Play
          </button>
          <button className="bg-gray-700/70 text-white font-semibold px-6 py-2 rounded-md hover:bg-gray-600/80 transition">
            + My List
          </button>
        </div>
      </div>
    </header>
  );
}
