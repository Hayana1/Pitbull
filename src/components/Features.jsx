import { motion } from "framer-motion";

const features = [
  {
    title: "Beginner-Friendly Classes",
    description:
      "No experience? No problem. Our coaches will get you in fighting shape with tailored training programs built from the ground up.",
    image:
      "https://images.unsplash.com/photo-1606335543042-57c525922933?auto=format&fit=crop&w=800&q=80",
    icon: "🥊",
  },
  {
    title: "Advanced Sparring",
    description:
      "Push your limits with technical sparring sessions and real fight simulations. Step up your game with elite partners.",
    image:
      "https://images.unsplash.com/photo-1517438322307-e67111335449?auto=format&fit=crop&w=800&q=80",
    icon: "⚡",
  },
  {
    title: "Strength & Conditioning",
    description:
      "Build explosive power and endurance with our full-body conditioning programs designed by champion trainers.",
    image:
      "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    icon: "🔥",
  },
];

export default function Features() {
  return (
    <section id="training" className="section-soft-bg bg-black text-white py-20 px-6 md:px-20 relative overflow-hidden">

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <motion.p
          className="text-red-500 uppercase tracking-[0.3em] text-xs font-semibold mb-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          What We Offer
        </motion.p>
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Train Like a <span className="text-red-500">Champion</span>
        </motion.h2>
        <motion.div
          className="w-10 h-px bg-red-500/60 mx-auto mb-14 rounded-full"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        />

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="group rounded-xl overflow-hidden transition-all duration-300 border border-neutral-800 hover:border-neutral-600"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -3 }}
            >
              <div className="relative overflow-hidden h-64">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                {/* Icon badge */}
                <div className="absolute top-4 left-4 text-2xl bg-black/60 backdrop-blur-sm rounded-lg px-3 py-1.5 border border-white/10">
                  {feature.icon}
                </div>
              </div>

              <div className="bg-neutral-900 p-6 text-left relative">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent" />
                <h3 className="text-base font-semibold text-white mb-2 group-hover:text-red-400 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                <div className="mt-4 flex items-center gap-2 text-red-500 text-xs font-semibold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Learn More</span>
                  <span>→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
