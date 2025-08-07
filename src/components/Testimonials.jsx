import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Alex Carter",
    feedback:
      "Joining Pitbull Club completely changed my fitness and boosted my confidence. The trainers are outstanding!",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Jessica Lee",
    feedback:
      "The community and the atmosphere here are unmatched. I've never felt more motivated to train hard!",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Chris Donovan",
    feedback:
      "The personalized attention and high-quality training made Pitbull Club my favorite place to box.",
    image: "https://randomuser.me/api/portraits/men/54.jpg",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-black py-20 px-6 md:px-20">
      <div className="max-w-6xl mx-auto text-center text-white">
        <motion.h2
          className="text-4xl font-bold mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          What Our Members Say
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-neutral-900 p-6 rounded-xl shadow-lg"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="rounded-full w-20 h-20 mx-auto mb-4"
              />
              <p className="text-gray-300 italic mb-4">
                "{testimonial.feedback}"
              </p>
              <h3 className="font-semibold text-red-500">{testimonial.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
