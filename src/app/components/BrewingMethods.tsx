import { motion } from "motion/react";

const brewingMethods = [
  {
    name: "V60 Pour Over",
    description: "Clean, bright, and complex. Perfect for highlighting delicate flavors.",
    time: "3-4 min",
    difficulty: "Intermediate",
    image: "https://images.unsplash.com/photo-1559648617-374af4ae6c2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBicmV3aW5nJTIwcG91ciUyMG92ZXIlMjB2NjB8ZW58MXx8fHwxNzc4MTM1Njg4fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    name: "Espresso",
    description: "Intense, rich, and full-bodied. The foundation of many coffee drinks.",
    time: "25-30 sec",
    difficulty: "Advanced",
    image: "https://images.unsplash.com/photo-1762723814176-a768a706c288?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxzcGVjaWFsdHklMjBjb2ZmZWUlMjBiZWFucyUyMGRhcmslMjByb2FzdHxlbnwxfHx8fDE3NzgxMzU2ODd8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    name: "French Press",
    description: "Full-bodied and aromatic. Showcases the coffee's natural oils.",
    time: "4-5 min",
    difficulty: "Beginner",
    image: "https://images.unsplash.com/photo-1770579673859-c38612f6ba66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxjb2ZmZWUlMjBicmV3aW5nJTIwcG91ciUyMG92ZXIlMjB2NjB8ZW58MXx8fHwxNzc4MTM1Njg4fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    name: "Cold Brew",
    description: "Smooth, sweet, and low-acid. Perfect for hot summer days.",
    time: "12-24 hrs",
    difficulty: "Beginner",
    image: "https://images.unsplash.com/photo-1771764672688-1b2175294bd0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxzcGVjaWFsdHklMjBjb2ZmZWUlMjBiZWFucyUyMGRhcmslMjByb2FzdHxlbnwxfHx8fDE3NzgxMzU2ODd8MA&ixlib=rb-4.1.0&q=80&w=1080"
  }
];

export function BrewingMethods() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-light text-[#111111] mb-4">
            Brewing Methods
          </h2>
          <p className="text-xl text-[#C1272D] opacity-70">
            Discover the perfect brewing method for your taste
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {brewingMethods.map((method, index) => (
            <motion.div
              key={method.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-3xl aspect-[3/4] cursor-pointer"
            >
              <img
                src={method.image}
                alt={method.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl mb-2">{method.name}</h3>
                <p className="text-[#F7D3D6] mb-4 text-sm leading-relaxed">
                  {method.description}
                </p>
                <div className="flex gap-4 text-xs">
                  <div>
                    <span className="text-[#F7D3D6] block">Brew Time</span>
                    <span>{method.time}</span>
                  </div>
                  <div>
                    <span className="text-[#F7D3D6] block">Difficulty</span>
                    <span>{method.difficulty}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
