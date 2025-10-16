import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-500 backdrop-blur-md ${
        scrolled
          ? "bg-black/80 shadow-lg"
          : "bg-gradient-to-b from-black/60 to-transparent"
      }`}
    >
      <div className="flex items-center justify-between max-w-7xl mx-auto px-6 py-3">
        <h1 className="text-3xl font-extrabold text-red-600 tracking-wide cursor-pointer">
          N<span className="text-white">ETFLIX</span>
        </h1>
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
          alt="avatar"
          className="w-9 h-9 rounded-md border-2 border-gray-400 hover:scale-110 transition-transform"
        />
      </div>
    </nav>
  );
}
