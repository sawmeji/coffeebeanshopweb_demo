import { motion } from "motion/react";
import { Mail } from "lucide-react";

export function Newsletter() {
  return (
    <section className="py-24 bg-[#C1272D]">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#F7D3D6] rounded-full mb-6">
            <Mail className="w-8 h-8 text-[#C1272D]" />
          </div>

          <h2 className="text-5xl md:text-6xl font-light text-[#FFF2F1] mb-4">
            Join Our Coffee Community
          </h2>
          <p className="text-xl text-[#F7D3D6] mb-10">
            Get brewing tips, exclusive offers, and early access to new beans
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full bg-white text-[#C1272D] placeholder:text-[#C1272D] placeholder:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#F7D3D6]"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-[#F7D3D6] text-[#C1272D] rounded-full hover:bg-[#FFF2F1] transition-colors whitespace-nowrap"
            >
              Subscribe
            </motion.button>
          </div>

          <p className="text-[#FFF2F1] opacity-60 text-sm mt-6">
            No spam, ever. Unsubscribe anytime.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
