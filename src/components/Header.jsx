import Navbar from "./Navbar";
import { motion } from "framer-motion";

const stats = [
  { value: "500+", label: "Members" },
  { value: "10+", label: "Years" },
  { value: "30+", label: "Champions" },
];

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

      {/* Gradient overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/75 via-black/50 to-black/85" />

      {/* Ligne fine en bas du hero */}
      <div className="absolute bottom-0 left-0 right-0 h-px z-20 bg-neutral-800" />

      {/* Navbar */}
      <div className="relative z-30 px-6 py-4 flex items-center justify-between">
        <motion.h1
          className="text-base font-bold text-white uppercase tracking-widest"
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
        transition={{ duration: 1, delay: 0.5 }}
      >
        {/* Badge */}
        <motion.div
          className="mb-6 inline-flex items-center gap-2 border border-white/15 bg-white/5 backdrop-blur-sm px-4 py-1.5 rounded-full text-gray-400 text-xs font-medium uppercase tracking-widest"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          Elite Boxing Academy — Montréal
        </motion.div>

        <motion.h2
          className="text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.9 }}
        >
          FORGE YOUR{" "}
          <span className="text-red-500">
            LEGACY
          </span>
        </motion.h2>

        <motion.p
          className="mt-4 text-sm md:text-base text-gray-400 max-w-lg font-light tracking-wide"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.1 }}
        >
          Join our boxing gym and push beyond your limits. Train hard. Fight smart. Live with purpose.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-col sm:flex-row items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.3 }}
        >
          <a
            href="#contact"
            className="relative inline-block bg-red-600 hover:bg-red-700 text-white font-semibold px-7 py-2.5 rounded-md transition-colors duration-200 text-sm uppercase tracking-wider"
          >
            Book a Free Trial
          </a>
          <a
            href="#pricing"
            className="text-xs text-gray-500 hover:text-gray-300 underline underline-offset-4 transition-colors duration-200 tracking-wide"
          >
            View pricing →
          </a>
        </motion.div>

        {/* Stats flottantes */}
        <motion.div
          className="mt-14 flex gap-8 md:gap-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.5 }}
        >
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-xl md:text-2xl font-semibold text-white">
                {stat.value}
              </p>
              <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1 text-gray-500"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-gray-500 to-transparent animate-pulse" />
      </motion.div>
    </header>
  );
}
