import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const pricingPlans = [
  {
    title: "Monthly Pass",
    price: "$100",
    period: "/month",
    features: [
      "Unlimited Classes",
      "Full Gym Access",
      "Free Boxing Gloves Rental",
    ],
  },
  {
    title: "6-Month Membership",
    price: "$600",
    period: "/6 months",
    features: [
      "All Monthly Benefits",
      "1 Personal Training Session",
      "Pitbull Club T-shirt",
      "Priority Class Booking",
    ],
    featured: true,
    badge: "Most Popular",
  },
  {
    title: "Annual Membership",
    price: "$1,200",
    period: "/year",
    features: [
      "All 6-Month Benefits",
      "3 Personal Training Sessions",
      "Custom Training Program",
      "Video Analysis Sessions",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section-soft-bg bg-neutral-900 text-white py-20 px-6 md:px-20 relative overflow-hidden">

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <motion.p
          className="text-red-500 uppercase tracking-[0.3em] text-xs font-semibold mb-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          Membership Plans
        </motion.p>
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Choose Your <span className="text-red-500">Plan</span>
        </motion.h2>
        <motion.div
          className="w-10 h-px bg-red-500/60 mx-auto mb-14 rounded-full"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        />

        <div className="grid md:grid-cols-3 gap-8 items-center">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              className={`relative rounded-xl p-7 transition-all duration-300 border ${
                plan.featured
                  ? "bg-neutral-800 border-red-600/60 scale-[1.02]"
                  : "bg-black border-neutral-800 hover:border-neutral-600"
              }`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={!plan.featured ? { y: -6 } : {}}
            >
              {/* Top line glow */}
              {plan.featured && (
                <div className="absolute top-0 left-0 right-0 h-px bg-red-600/60 rounded-t-xl" />
              )}

              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
                  {plan.badge}
                </div>
              )}

              <h3 className="text-base font-semibold mb-2">{plan.title}</h3>

              <div className="mb-5 flex items-end justify-center gap-1">
                <p className="text-4xl font-bold">{plan.price}</p>
                <p className={`text-sm mb-1.5 ${plan.featured ? "text-gray-400" : "text-gray-500"}`}>{plan.period}</p>
              </div>

              <ul className="mb-8 space-y-3 text-left">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm">
                    <CheckCircle
                      className={plan.featured ? "text-white" : "text-red-500"}
                      size={18}
                    />
                    <span className={plan.featured ? "text-white" : "text-gray-300"}>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block text-center px-6 py-2.5 rounded-lg font-semibold text-sm uppercase tracking-wider transition-colors duration-200 ${
                  plan.featured
                    ? "bg-red-600 hover:bg-red-700 text-white"
                    : "bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-700"
                }`}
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
