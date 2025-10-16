
import { motion, AnimatePresence } from "framer-motion";

export default function TrailerModal({
  open,
  youtubeKey,
  onClose,
}: {
  open: boolean;
  youtubeKey: string | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
        >
          <div className="relative bg-black rounded-2xl overflow-hidden w-[90%] md:w-[70%] lg:w-[60%] shadow-xl">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white text-2xl hover:text-red-500"
            >
              ✖
            </button>
            {youtubeKey ? (
              <iframe
                width="100%"
                height="400"
                src={`https://www.youtube.com/embed/${youtubeKey}?autoplay=1`}
                title="Trailer"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            ) : (
              <div className="text-white text-center p-12">
                🚫 Trailer not available
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
