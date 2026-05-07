import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#C1272D]">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(rgba(59, 42, 35, 0.7), rgba(59, 42, 35, 0.8)), url('https://images.unsplash.com/photo-1773118360548-a46d54c0962a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxzcGVjaWFsdHklMjBjb2ZmZWUlMjBiZWFucyUyMGRhcmslMjByb2FzdHxlbnwxfHx8fDE3NzgxMzU2ODd8MA&ixlib=rb-4.1.0&q=80&w=1080')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-8xl font-light text-[#FFF2F1] mb-6 tracking-tight">
            The Art of
            <br />
            Specialty Coffee
          </h1>

          <p className="text-xl md:text-2xl text-[#F7D3D6] max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            Ethically sourced, meticulously roasted, and delivered to your door.
            Experience coffee as it was meant to be.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-[#FFF2F1] text-[#C1272D] rounded-full flex items-center justify-center gap-2 transition-all hover:bg-[#FFF5F5]"
            >
              Shop Beans
              <ArrowRight className="w-5 h-5" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-[#FFF2F1] text-[#FFF2F1] rounded-full transition-all hover:bg-[#FFF2F1] hover:text-[#C1272D]"
            >
              Explore Origins
            </motion.button>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-[#FFF2F1] rounded-full flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-[#FFF2F1] rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
