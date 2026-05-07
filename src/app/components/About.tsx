import { motion } from "motion/react";
import { Heart, Leaf, Award } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-[#C1272D] text-[#FFF2F1]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-light mb-6">
              Our Story
            </h2>
            <p className="text-xl text-[#F7D3D6] mb-6 leading-relaxed">
              Founded in 2018, we started with a simple mission: to bring the world's finest specialty coffee directly to your home while honoring the farmers and communities who make it possible.
            </p>
            <p className="text-lg text-[#FFF2F1] opacity-80 leading-relaxed mb-8">
              Every bean is carefully selected from sustainable farms, roasted in small batches to perfection, and packaged with care. We believe great coffee should tell a story—from the soil it grew in to the cup you're holding.
            </p>

            <div className="grid grid-cols-3 gap-8">
              <div>
                <Heart className="w-8 h-8 text-[#F7D3D6] mb-3" />
                <h4 className="mb-2">Ethical Sourcing</h4>
                <p className="text-sm text-[#FFF2F1] opacity-70">
                  Direct trade with farmers
                </p>
              </div>
              <div>
                <Leaf className="w-8 h-8 text-[#F7D3D6] mb-3" />
                <h4 className="mb-2">Sustainable</h4>
                <p className="text-sm text-[#FFF2F1] opacity-70">
                  Zero-waste packaging
                </p>
              </div>
              <div>
                <Award className="w-8 h-8 text-[#F7D3D6] mb-3" />
                <h4 className="mb-2">Award Winning</h4>
                <p className="text-sm text-[#FFF2F1] opacity-70">
                  Specialty grade beans
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1753791913923-c57ad5ff9c4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxzcGVjaWFsdHklMjBjb2ZmZWUlMjBiZWFucyUyMGRhcmslMjByb2FzdHxlbnwxfHx8fDE3NzgxMzU2ODd8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Coffee roasting"
              className="rounded-3xl shadow-2xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
