import { motion } from "motion/react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Coffee Enthusiast",
    content: "The Ethiopian Yirgacheffe changed how I think about coffee. The floral notes are absolutely stunning, and the quality is unmatched.",
    rating: 5,
  },
  {
    name: "Marcus Rodriguez",
    role: "Café Owner",
    content: "I've been sourcing from many roasters, but this is the only brand I trust for my personal morning ritual. The attention to detail shows in every cup.",
    rating: 5,
  },
  {
    name: "Emily Park",
    role: "Designer",
    content: "Beyond the incredible taste, I love the sustainable packaging and the story behind each origin. It's coffee with a conscience.",
    rating: 5,
  }
];

export function Testimonials() {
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
            What Our Community Says
          </h2>
          <p className="text-xl text-[#C1272D] opacity-70">
            Join thousands of coffee lovers who've elevated their daily ritual
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="bg-[#FFF2F1] rounded-3xl p-8"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#C1272D] text-[#C1272D]" />
                ))}
              </div>

              <p className="text-[#C1272D] mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              <div>
                <p className="text-[#111111]">{testimonial.name}</p>
                <p className="text-[#C1272D] opacity-60 text-sm">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
