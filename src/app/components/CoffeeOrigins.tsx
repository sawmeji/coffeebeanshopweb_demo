import { motion } from "motion/react";
import { Globe, Mountain, Droplets } from "lucide-react";

const origins = [
  {
    country: "Ethiopia",
    region: "Yirgacheffe",
    description: "The birthplace of coffee. Floral, bright, and complex with notes of bergamot and jasmine.",
    altitude: "1,700 - 2,200m",
    process: "Washed",
    icon: Mountain,
  },
  {
    country: "Colombia",
    region: "Huila",
    description: "Rich volcanic soil creates balanced beans with caramel sweetness and bright acidity.",
    altitude: "1,500 - 2,000m",
    process: "Washed",
    icon: Droplets,
  },
  {
    country: "Brazil",
    region: "Cerrado",
    description: "Bold and smooth with chocolatey undertones. Perfect for espresso and dark roasts.",
    altitude: "800 - 1,300m",
    process: "Natural",
    icon: Globe,
  },
  {
    country: "Myanmar",
    region: "Shan State",
    description: "Emerging specialty origin with unique honey-sweet profile and tea-like complexity.",
    altitude: "1,000 - 1,500m",
    process: "Honey",
    icon: Mountain,
  }
];

export function CoffeeOrigins() {
  return (
    <section id="origins" className="py-24 bg-[#C1272D] text-[#FFF2F1]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-light mb-4">
            Coffee Origins
          </h2>
          <p className="text-xl text-[#F7D3D6]">
            A journey through the world's most prestigious coffee-growing regions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {origins.map((origin, index) => {
            const Icon = origin.icon;
            return (
              <motion.div
                key={origin.country}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="bg-[#4A362E] rounded-3xl p-8 backdrop-blur-sm hover:bg-[#5A463E] transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-[#F7D3D6] rounded-2xl">
                    <Icon className="w-6 h-6 text-[#C1272D]" />
                  </div>
                  <div>
                    <h3 className="text-2xl mb-1">{origin.country}</h3>
                    <p className="text-[#F7D3D6]">{origin.region}</p>
                  </div>
                </div>

                <p className="text-[#FFF2F1] opacity-80 mb-6 leading-relaxed">
                  {origin.description}
                </p>

                <div className="flex gap-6 text-sm">
                  <div>
                    <span className="text-[#F7D3D6] block mb-1">Altitude</span>
                    <span className="text-white">{origin.altitude}</span>
                  </div>
                  <div>
                    <span className="text-[#F7D3D6] block mb-1">Process</span>
                    <span className="text-white">{origin.process}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
