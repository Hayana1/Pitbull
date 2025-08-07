import { motion } from "framer-motion";

export default function MeetCoach() {
  return (
    <section className="bg-neutral-900 text-white py-20 px-6 md:px-20">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <motion.img
          src="image/coach.jpg"
          alt="Head Coach"
          className="rounded-lg shadow-lg object-cover h-80 w-full md:w-1/2"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        />

        <motion.div
          className="flex-1 text-left"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4 text-red-500">
            Meet Your Coach
          </h2>
          <p className="text-lg text-gray-300 mb-6">
            Meet Shahin – A passionate boxer with a heart of gold. Beyond the
            ring, he's known for his kindness, loyalty, and ability to uplift
            everyone around him. Whether he's training hard or supporting his
            friends, Shahin brings energy, warmth, and integrity to everything
            he does.
          </p>
          <a
            href="#contact"
            className="inline-block bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-md font-semibold transition-transform hover:scale-105"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}
