import { motion } from "motion/react";
import { Instagram } from "lucide-react";

const instagramImages = [
  "https://images.unsplash.com/photo-1672707069442-91a5854ce1c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBsaWZlc3R5bGUlMjBhZXN0aGV0aWMlMjBtaW5pbWFsfGVufDF8fHx8MTc3ODEzNTY5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1672707069464-ca9c580043cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjb2ZmZWUlMjBsaWZlc3R5bGUlMjBhZXN0aGV0aWMlMjBtaW5pbWFsfGVufDF8fHx8MTc3ODEzNTY5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1771680739786-9bc9584e332b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxjb2ZmZWUlMjBsaWZlc3R5bGUlMjBhZXN0aGV0aWMlMjBtaW5pbWFsfGVufDF8fHx8MTc3ODEzNTY5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1755884931646-ae6e1d227717?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxjb2ZmZWUlMjBsaWZlc3R5bGUlMjBhZXN0aGV0aWMlMjBtaW5pbWFsfGVufDF8fHx8MTc3ODEzNTY5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1586848384751-aa8f7ee302c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxjb2ZmZWUlMjBicmV3aW5nJTIwcG91ciUyMG92ZXIlMjB2NjB8ZW58MXx8fHwxNzc4MTM1Njg4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1764361276489-79b17d9a8782?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxzcGVjaWFsdHklMjBjb2ZmZWUlMjBiZWFucyUyMGRhcmslMjByb2FzdHxlbnwxfHx8fDE3NzgxMzU2ODd8MA&ixlib=rb-4.1.0&q=80&w=1080",
];

export function SocialGallery() {
  return (
    <section className="py-24 bg-[#FFF5F5]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Instagram className="w-8 h-8 text-[#C1272D]" />
            <h2 className="text-5xl md:text-6xl font-light text-[#111111]">
              @specialtybeans
            </h2>
          </div>
          <p className="text-xl text-[#C1272D] opacity-70">
            Share your coffee moments with #MySpecialtyMoment
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramImages.map((image, index) => (
            <motion.a
              key={index}
              href="#"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="relative aspect-square rounded-2xl overflow-hidden group cursor-pointer"
            >
              <img
                src={image}
                alt={`Coffee lifestyle ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#C1272D] opacity-0 group-hover:opacity-20 transition-opacity" />
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#C1272D] text-white rounded-full hover:bg-[#991A20] transition-colors"
          >
            <Instagram className="w-5 h-5" />
            Follow Us on Instagram
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
