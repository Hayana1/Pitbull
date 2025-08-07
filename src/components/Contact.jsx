import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-neutral-900 text-white py-20 px-6 md:px-20"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
        {/* Contact Details */}
        <motion.div
          className="flex flex-col justify-center"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-6">Get in Touch</h2>
          <p className="mb-8 text-gray-300">
            Have questions or ready to start training? Reach out and we'll
            respond quickly!
          </p>

          <ul className="space-y-6 text-lg">
            <li className="flex items-center gap-4">
              <MapPin className="text-red-500" />
              123 Boxing Street, Montreal, QC
            </li>
            <li className="flex items-center gap-4">
              <Phone className="text-red-500" />
              (514) 123-4567
            </li>
            <li className="flex items-center gap-4">
              <Mail className="text-red-500" />
              contact@pitbullclub.com
            </li>
          </ul>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          className="bg-black rounded-lg shadow-lg p-8 space-y-4"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <input
            type="text"
            placeholder="Name"
            required
            className="w-full px-4 py-3 rounded-md bg-neutral-800 text-white outline-none"
          />
          <input
            type="email"
            placeholder="Email"
            required
            className="w-full px-4 py-3 rounded-md bg-neutral-800 text-white outline-none"
          />
          <textarea
            placeholder="Your Message"
            rows="4"
            required
            className="w-full px-4 py-3 rounded-md bg-neutral-800 text-white outline-none resize-none"
          />
          <button
            type="submit"
            className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-md font-semibold transition-transform hover:scale-105 w-full"
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
}
