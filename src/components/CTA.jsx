import { motion } from "framer-motion";

export default function CallToAction() {
  return (
    <section className="relative bg-black text-white py-24 px-6 md:px-20 overflow-hidden">
      {/* Top & bottom lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-neutral-800" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-neutral-800" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.p
          className="text-red-500 uppercase tracking-[0.3em] text-xs font-semibold mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          Start Today
        </motion.p>

        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-5 leading-tight"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Ready to Step{" "}
          <span className="text-red-500">
            into the Ring?
          </span>
        </motion.h2>

        <motion.p
          className="text-gray-400 text-sm md:text-base mb-8 max-w-lg mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Join Pitbull Club today and start your boxing journey.{" "}
          <span className="text-white font-semibold">Your first session is on us.</span>
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          viewport={{ once: true }}
        >
          <a
            href="#contact"
            className="inline-block bg-red-600 hover:bg-red-700 px-8 py-3 rounded-lg font-semibold text-sm transition-colors duration-200 uppercase tracking-wider"
          >
            Book Your Free Trial
          </a>
          <a
            href="#about"
            className="text-sm text-gray-500 hover:text-white underline underline-offset-4 transition-colors duration-200 tracking-wide"
          >
            Learn more about us →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
