import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Alex Carter",
    role: "Member since 2022",
    feedback:
      "Joining Pitbull Club completely changed my fitness and boosted my confidence. The trainers are outstanding and the atmosphere pushes you every single session!",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    stars: 5,
  },
  {
    name: "Jessica Lee",
    role: "Member since 2021",
    feedback:
      "The community and the atmosphere here are unmatched. I've never felt more motivated to train hard. Shahin genuinely cares about every single one of us.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    stars: 5,
  },
  {
    name: "Chris Donovan",
    role: "Member since 2023",
    feedback:
      "The personalized attention and high-quality training made Pitbull Club my favorite place to box. I went from zero experience to my first sparring match in 3 months.",
    image: "https://randomuser.me/api/portraits/men/54.jpg",
    stars: 5,
  },
];

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5 mb-4">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-red-500 fill-red-500" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="section-soft-bg bg-black py-20 px-6 md:px-20 relative overflow-hidden">

      <div className="max-w-6xl mx-auto text-center text-white relative z-10">
        <motion.p
          className="text-red-500 uppercase tracking-[0.3em] text-xs font-semibold mb-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          Testimonials
        </motion.p>
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          What Our <span className="text-red-500">Members</span> Say
        </motion.h2>
        <motion.div
          className="w-10 h-px bg-red-500/60 mx-auto mb-14 rounded-full"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        />

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="relative bg-neutral-900 border border-neutral-800 hover:border-neutral-600 p-6 rounded-xl transition-all duration-300 text-left group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -2 }}
            >
              {/* Top glow on hover */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Quote mark */}
              <span className="text-4xl font-bold text-red-500/15 leading-none select-none">"</span>

              <StarRating count={testimonial.stars} />

              <p className="text-gray-300 italic text-sm leading-relaxed mb-6">
                {testimonial.feedback}
              </p>

              <div className="flex items-center gap-3 border-t border-neutral-800 pt-5 mt-auto">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="rounded-full w-11 h-11 border-2 border-red-500/40"
                />
                <div>
                  <h3 className="font-bold text-white text-sm">{testimonial.name}</h3>
                  <p className="text-red-400 text-xs">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
