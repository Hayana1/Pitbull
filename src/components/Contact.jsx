import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const contactInfo = [
  { icon: MapPin, label: "Address", value: "123 Boxing Street, Montreal, QC" },
  { icon: Phone, label: "Phone", value: "(514) 123-4567" },
  { icon: Mail, label: "Email", value: "contact@pitbullclub.com" },
  { icon: Clock, label: "Hours", value: "Mon–Sat: 7AM – 10PM" },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="section-soft-bg bg-neutral-900 text-white py-20 px-6 md:px-20 relative overflow-hidden"
    >

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <motion.p
            className="text-red-500 uppercase tracking-[0.3em] text-xs font-semibold mb-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Contact Us
          </motion.p>
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Get in <span className="text-red-500">Touch</span>
          </motion.h2>
          <motion.div
            className="w-10 h-px bg-red-500/60 mx-auto rounded-full"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Details */}
          <motion.div
            className="flex flex-col justify-center"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-400 mb-8 leading-relaxed">
              Have questions or ready to start training? Reach out and we'll get back to you as fast as a jab.
            </p>

            <ul className="space-y-5">
              {contactInfo.map((item, i) => (
                <li key={i} className="flex items-center gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-red-500/20 transition-colors duration-300">
                    <item.icon className="text-red-500" size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-0.5">{item.label}</p>
                    <p className="text-white font-medium">{item.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            className="relative bg-black rounded-2xl shadow-2xl p-8 space-y-4 border border-neutral-800"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent rounded-t-2xl" />

            <div>
              <label className="block text-xs text-gray-500 uppercase tracking-wider mb-2">Name</label>
              <input
                type="text"
                placeholder="Your full name"
                required
                className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-800 text-white placeholder-gray-600 outline-none focus:border-red-500/60 focus:shadow-[0_0_0_3px_rgba(239,68,68,0.1)] transition-all duration-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 uppercase tracking-wider mb-2">Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                required
                className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-800 text-white placeholder-gray-600 outline-none focus:border-red-500/60 focus:shadow-[0_0_0_3px_rgba(239,68,68,0.1)] transition-all duration-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 uppercase tracking-wider mb-2">Message</label>
              <textarea
                placeholder="Tell us about your goals..."
                rows="4"
                required
                className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-800 text-white placeholder-gray-600 outline-none focus:border-red-500/60 focus:shadow-[0_0_0_3px_rgba(239,68,68,0.1)] transition-all duration-200 resize-none text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-semibold uppercase tracking-wider text-sm transition-colors duration-200"
            >
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
