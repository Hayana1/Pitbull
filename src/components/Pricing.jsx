import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const pricingPlans = [
  {
    title: "Monthly Pass",
    price: "$100",
    features: [
      "Unlimited Classes",
      "Full Gym Access",
      "Free Boxing Gloves Rental",
    ],
  },
  {
    title: "6-Month Membership",
    price: "$600",
    features: [
      "All Monthly Benefits",
      "1 Personal Training Session",
      "Pitbull Club T-shirt",
    ],
    featured: true,
  },
  {
    title: "Annual Membership",
    price: "$1200",
    features: [
      "All 6-Month Benefits",
      "3 Personal Training Sessions",
      "Custom Training Program",
    ],
  },
];

export default function Pricing() {
  return (
    <section className="bg-neutral-900 text-white py-20 px-6 md:px-20">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2
          className="text-4xl font-bold mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Membership & Pricing
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              className={`rounded-xl p-8 shadow-xl ${
                plan.featured ? "bg-red-500 scale-105" : "bg-black"
              } transition-transform duration-300 hover:scale-105`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-4">{plan.title}</h3>
              <p className="text-4xl font-extrabold mb-6">{plan.price}</p>
              <ul className="mb-8 space-y-3 text-left">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle className="text-white" size={20} />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`inline-block px-6 py-2 rounded-md font-semibold ${
                  plan.featured
                    ? "bg-white text-red-500 hover:bg-neutral-200"
                    : "bg-red-500 hover:bg-red-600 text-white"
                } transition-colors duration-200`}
              >
                Choose Plan
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
