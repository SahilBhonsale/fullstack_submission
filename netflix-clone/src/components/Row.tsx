
import type { TMDBItem } from "../types/tmdb";
import { imageUrl } from "../api/tmdb";
import { motion } from "framer-motion";

export default function Row({
  title,
  items,
  onOpen,
}: {
  title: string;
  items: TMDBItem[];
  onOpen: (item: TMDBItem) => void;
}) {
  return (
    <div className="my-8">
      <h2 className="text-white text-2xl font-bold mb-3 px-4">{title}</h2>
      <motion.div
        className="flex gap-3 overflow-x-scroll scrollbar-hide py-2 px-4"
        whileTap={{ cursor: "grabbing" }}
      >
        {items.map((movie) => (
          <motion.div
            key={movie.id}
            whileHover={{ scale: 1.1, zIndex: 20 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="min-w-[160px] md:min-w-[220px] relative cursor-pointer group"
            onClick={() => onOpen(movie)}
          >
            <img
              src={imageUrl(
                movie.poster_path ?? movie.backdrop_path ?? "",
                "w342"
              )}
              alt={movie.title || movie.name}
              className="rounded-lg transition-all duration-300 shadow-lg group-hover:shadow-2xl"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100">
              <span className="text-white text-lg font-semibold">▶</span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
