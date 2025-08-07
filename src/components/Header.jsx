import Navbar from "./Navbar";
import { motion } from "framer-motion";

export default function Header() {
  return (
    <header className="relative w-full h-screen overflow-hidden bg-black">
      {/* Vidéo de fond */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="image/boxe.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Filtre sombre sur la vidéo */}
      <div className="absolute inset-0 bg-black/50 z-10" />

      {/* Navbar au-dessus de tout */}
      <div className="relative z-20 px-6 py-4 flex items-center justify-between">
        <motion.h1
          className="text-xl font-extrabold text-white uppercase tracking-wide"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          Pitbull <span className="text-red-500">Club</span>
        </motion.h1>
        <Navbar />
      </div>

      {/* Contenu centré */}
      <motion.div
        className="absolute inset-0 z-20 flex flex-col justify-center items-center px-4 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
      >
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-white drop-shadow-md"
          initial={{ y: 40 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          Welcome to <span className="text-red-500">Pitbull Club</span>
        </motion.h2>
        <motion.p
          className="mt-4 text-base md:text-lg text-gray-200 max-w-xl"
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
        >
          Join our boxing gym and push your limits.
        </motion.p>
        <motion.a
          href="#contact"
          className="mt-6 inline-block bg-red-500 hover:bg-red-600 text-white font-medium px-6 py-2 rounded-md shadow-md transition-transform transform hover:scale-105 text-sm md:text-base"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.3 }}
        >
          Book a Free Trial
        </motion.a>
      </motion.div>
    </header>
  );
}
