import { motion } from "motion/react";
import { ShoppingCart, MapPin } from "lucide-react";

const coffeeProducts = [
  {
    id: 1,
    name: "Ethiopian Yirgacheffe",
    origin: "Ethiopia",
    roast: "Light",
    notes: ["Floral", "Citrus", "Jasmine"],
    price: 24.99,
    image: "https://images.unsplash.com/photo-1770081485131-d978211245aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGVjaWFsdHklMjBjb2ZmZWUlMjBiZWFucyUyMGRhcmslMjByb2FzdHxlbnwxfHx8fDE3NzgxMzU2ODd8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 2,
    name: "Colombian Supremo",
    origin: "Colombia",
    roast: "Medium",
    notes: ["Caramel", "Nuts", "Chocolate"],
    price: 22.99,
    image: "https://images.unsplash.com/photo-1761936513644-cbc5f3207139?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxzcGVjaWFsdHklMjBjb2ZmZWUlMjBiZWFucyUyMGRhcmslMjByb2FzdHxlbnwxfHx8fDE3NzgxMzU2ODd8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 3,
    name: "Brazilian Cerrado",
    origin: "Brazil",
    roast: "Dark",
    notes: ["Bold", "Cocoa", "Smoky"],
    price: 21.99,
    image: "https://images.unsplash.com/photo-1716078062319-0141d3323aa2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxzcGVjaWFsdHklMjBjb2ZmZWUlMjBiZWFucyUyMGRhcmslMjByb2FzdHxlbnwxfHx8fDE3NzgxMzU2ODd8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 4,
    name: "Myanmar Golden",
    origin: "Myanmar",
    roast: "Medium-Light",
    notes: ["Honey", "Berries", "Tea-like"],
    price: 26.99,
    image: "https://images.unsplash.com/photo-1775871030062-e7db92d6e052?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxzcGVjaWFsdHklMjBjb2ZmZWUlMjBiZWFucyUyMGRhcmslMjByb2FzdHxlbnwxfHx8fDE3NzgxMzU2ODd8MA&ixlib=rb-4.1.0&q=80&w=1080"
  }
];

import { useCart } from "../context/CartContext";

export function FeaturedBeans() {
  const { addItem } = useCart();

  return (
    <section id="shop" className="py-24 bg-[#FFF5F5]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-light text-[#111111] mb-4">
            Featured Beans
          </h2>
          <p className="text-xl text-[#C1272D] opacity-70">
            Handpicked selections from the world's finest coffee regions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {coffeeProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-[#FFF2F1] text-[#C1272D] px-3 py-1 rounded-full text-sm">
                  {product.roast}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-[#C1272D] opacity-60 mb-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{product.origin}</span>
                </div>

                <h3 className="text-xl mb-3 text-[#111111]">
                  {product.name}
                </h3>

                <div className="flex flex-wrap gap-2 mb-4">
                  {product.notes.map((note, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-[#FFF2F1] text-[#C1272D] rounded-full text-xs"
                    >
                      {note}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#FFF2F1]">
                  <span className="text-2xl text-[#111111]">
                    ${product.price}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() =>
                      addItem({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.image,
                        description: product.origin,
                      })
                    }
                    className="p-3 bg-[#C1272D] text-white rounded-full hover:bg-[#991A20] transition-colors"
                  >
                    <ShoppingCart className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
