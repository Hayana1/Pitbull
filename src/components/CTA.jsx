import { motion } from "framer-motion";

export default function CallToAction() {
  return (
    <section className="bg-black text-white py-20 px-6 md:px-20">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          Ready to Step into the Ring?
        </motion.h2>

        <motion.p
          className="text-gray-300 text-lg md:text-xl mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Join Pitbull Club today and start your boxing journey. Your first
          session is on us!
        </motion.p>

        <motion.a
          href="#contact"
          className="inline-block bg-red-500 hover:bg-red-600 px-8 py-3 rounded-lg font-semibold text-lg shadow-xl transition-transform transform hover:scale-110"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
        >
          Book Your Free Trial
        </motion.a>
      </div>
    </section>
  );
}
