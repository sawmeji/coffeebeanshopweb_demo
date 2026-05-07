import { motion } from "motion/react";
import { Check, Zap } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: 29,
    frequency: "month",
    description: "Perfect for the occasional coffee lover",
    features: [
      "1 bag of specialty beans (250g)",
      "Rotating single origins",
      "Brew guide included",
      "Free shipping",
    ],
    popular: false,
  },
  {
    name: "Enthusiast",
    price: 54,
    frequency: "month",
    description: "For the daily coffee ritual",
    features: [
      "2 bags of specialty beans (500g)",
      "Mix of origins and roasts",
      "Detailed tasting notes",
      "Priority shipping",
      "Member exclusive beans",
    ],
    popular: true,
  },
  {
    name: "Connoisseur",
    price: 99,
    frequency: "month",
    description: "The ultimate coffee experience",
    features: [
      "4 bags of specialty beans (1kg)",
      "Rare micro-lot selections",
      "Video brewing tutorials",
      "Free expedited shipping",
      "Early access to new releases",
      "10% off all shop items",
    ],
    popular: false,
  }
];

export function Subscription() {
  return (
    <section className="py-24 bg-[#FFF2F1]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-light text-[#111111] mb-4">
            Coffee Subscription
          </h2>
          <p className="text-xl text-[#C1272D] opacity-70">
            Fresh beans delivered to your door every month
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className={`relative bg-white rounded-3xl p-8 ${
                plan.popular ? 'ring-2 ring-[#C1272D] shadow-2xl scale-105' : 'shadow-sm'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-[#C1272D] text-white px-4 py-1 rounded-full text-sm flex items-center gap-1">
                    <Zap className="w-4 h-4" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl text-[#111111] mb-2">{plan.name}</h3>
                <p className="text-[#C1272D] opacity-60 text-sm mb-6">
                  {plan.description}
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl text-[#111111]">${plan.price}</span>
                  <span className="text-[#C1272D] opacity-60">/{plan.frequency}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#C1272D] flex-shrink-0 mt-0.5" />
                    <span className="text-[#C1272D] opacity-80">{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-4 rounded-full transition-all ${
                  plan.popular
                    ? 'bg-[#C1272D] text-white hover:bg-[#991A20]'
                    : 'bg-[#FFF2F1] text-[#C1272D] hover:bg-[#F7D3D6]'
                }`}
              >
                Subscribe Now
              </motion.button>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-[#C1272D] opacity-60 mt-8">
          Cancel or modify your subscription anytime. No commitments.
        </p>
      </div>
    </section>
  );
}
