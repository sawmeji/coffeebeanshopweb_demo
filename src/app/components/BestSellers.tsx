import { motion } from "motion/react";
import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ShoppingCart, ChevronLeft, ChevronRight } from "lucide-react";
import { useCart } from "../context/CartContext";

const bestSellers = [
  {
    id: 1,
    name: "House Blend",
    description: "Our signature balanced roast. Perfect for every occasion.",
    price: 19.99,
    image:
      "https://images.unsplash.com/photo-1770081485131-d978211245aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGVjaWFsdHklMjBjb2ZmZWUlMjBiZWFucyUyMGRhcmslMjByb2FzdHxlbnwxfHx8fDE3NzgxMzU2ODd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Morning Glory",
    description: "Bright and energizing light roast to start your day right.",
    price: 23.99,
    image:
      "https://images.unsplash.com/photo-1669643219411-1ae4d5958f86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8c3BlY2lhbHR5JTIwY29mZmVlJTIwYmVhbnMlMjBkYXJrJTIwcm9hc3R8ZW58MXx8fHwxNzc4MTM1Njg3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    badge: "Customer Favorite",
  },
  {
    id: 3,
    name: "Midnight Roast",
    description: "Bold and rich dark roast with chocolatey depth.",
    price: 21.99,
    image:
      "https://images.unsplash.com/photo-1716078062319-0141d3323aa2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxzcGVjaWFsdHklMjBjb2ZmZWUlMjBiZWFucyUyMGRhcmslMjByb2FzdHxlbnwxfHx8fDE3NzgxMzU2ODd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    badge: "Top Rated",
  },
  {
    id: 4,
    name: "Decaf Delight",
    description: "All the flavor, none of the caffeine. Swiss water processed.",
    price: 22.99,
    image:
      "https://images.unsplash.com/photo-1761936513644-cbc5f3207139?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxzcGVjaWFsdHklMjBjb2ZmZWUlMjBiZWFucyUyMGRhcmslMjByb2FzdHxlbnwxfHx8fDE3NzgxMzU2ODd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    badge: "Premium",
  },
];

export function BestSellers() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const { addItem } = useCart();

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section className="py-24 bg-[#FFF2F1] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-light text-[#111111] mb-4">
            Best Sellers
          </h2>
          <p className="text-xl text-[#8A1D20] opacity-80">
            Our most loved coffee beans, tried and trusted by thousands
          </p>
        </motion.div>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {bestSellers.map((product) => (
                <div
                  key={product.id}
                  className="flex-[0_0_100%] min-w-0 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-4"
                >
                  <motion.div
                    whileHover={{ y: -8 }}
                    className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 bg-[#C1272D] text-white px-3 py-1 rounded-full text-sm">
                        {product.badge}
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-2xl text-[#111111] mb-2">
                        {product.name}
                      </h3>
                      <p className="text-[#8A1D20] opacity-80 mb-6">
                        {product.description}
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="text-2xl text-[#C1272D]">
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
                              description: product.description,
                            })
                          }
                          className="px-6 py-3 bg-[#C1272D] text-white rounded-full flex items-center gap-2 hover:bg-[#991A20] transition-colors"
                        >
                          <ShoppingCart className="w-5 h-5" />
                          Add to Cart
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={scrollPrev}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 w-12 h-12 bg-[#C1272D] text-white rounded-full items-center justify-center hover:bg-[#991A20] transition-colors shadow-lg z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={scrollNext}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 w-12 h-12 bg-[#C1272D] text-white rounded-full items-center justify-center hover:bg-[#991A20] transition-colors shadow-lg z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
