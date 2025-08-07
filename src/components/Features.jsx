import { motion } from "framer-motion";

const features = [
  {
    title: "Beginner-Friendly Classes",
    description:
      "No experience? No problem. Our coaches will get you in fighting shape with tailored training.",
    image:
      "https://images.unsplash.com/photo-1606335543042-57c525922933?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Advanced Sparring",
    description:
      "Push your limits with technical sparring sessions and real fight simulations.",
    image:
      "https://images.unsplash.com/photo-1517438322307-e67111335449?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Strength & Conditioning",
    description:
      "Build explosive power and endurance with our full-body conditioning programs.",
    image:
      "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

export default function Features() {
  return (
    <section className="bg-black text-white py-20 px-6 md:px-20">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Train Like a Champion
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="rounded-xl overflow-hidden shadow-lg hover:shadow-red-500/50 transition-shadow duration-300"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <img
                src={feature.image}
                alt={feature.title}
                className="w-full h-64 object-cover"
              />
              <div className="bg-neutral-900 p-6 text-left">
                <h3 className="text-xl font-semibold text-red-500 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
