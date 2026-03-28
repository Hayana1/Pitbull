import { motion } from "framer-motion";

const achievements = [
  { value: "15+", label: "Years Training" },
  { value: "200+", label: "Students Coached" },
  { value: "3x", label: "Regional Champion" },
];

export default function MeetCoach() {
  return (
    <section id="about" className="section-soft-bg bg-neutral-900 text-white py-20 px-6 md:px-20 relative overflow-hidden">

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.p
          className="text-red-500 uppercase tracking-[0.3em] text-xs font-semibold mb-3 text-center md:text-left"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          Behind the Team
        </motion.p>

        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Image with frame */}
          <motion.div
            className="relative w-full md:w-1/2 flex-shrink-0"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            {/* Decorative red border offset */}
            <div className="absolute -top-3 -left-3 w-full h-full border-2 border-red-500/40 rounded-xl pointer-events-none" />
            <img
              src="image/coach.jpg"
              alt="Head Coach Shahin"
              className="rounded-xl shadow-2xl object-cover h-80 w-full relative z-10"
            />
            {/* Overlay gradient bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent rounded-b-xl z-10" />
            {/* Name tag */}
            <div className="absolute bottom-4 left-4 z-20 bg-black/80 backdrop-blur-sm border border-white/10 rounded-lg px-4 py-2">
              <p className="text-white font-bold text-sm">Shahin</p>
              <p className="text-red-400 text-xs uppercase tracking-wider">Head Coach</p>
            </div>
          </motion.div>

          <motion.div
            className="flex-1 text-left"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-2 leading-tight">
              Meet Your <span className="text-red-500">Coach</span>
            </h2>
            <div className="w-8 h-px bg-red-500/60 rounded-full mb-5" />
            <p className="text-gray-400 leading-relaxed mb-7 text-sm">
              Meet <span className="text-white font-semibold">Shahin</span> – a passionate boxer with a heart of gold.
              Beyond the ring, he's known for his kindness, loyalty, and ability to uplift everyone around him.
              Whether he's training hard or supporting his fighters, Shahin brings energy, warmth, and integrity
              to everything he does.
            </p>

            {/* Achievement stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {achievements.map((item, i) => (
                <div key={i} className="bg-black/40 border border-neutral-800 rounded-xl p-4 text-center">
                  <p className="text-xl font-semibold text-red-500">{item.value}</p>
                  <p className="text-xs text-gray-500 mt-1 uppercase tracking-wide">{item.label}</p>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-block bg-red-600 hover:bg-red-700 text-white px-7 py-2.5 rounded-md font-semibold transition-colors duration-200 uppercase tracking-wider text-sm"
            >
              Train With Shahin
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
