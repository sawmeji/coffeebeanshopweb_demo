import { useState } from "react";
import { motion } from "motion/react";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useCart } from "../context/CartContext";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { cartCount, toggleCart } = useCart();
  const links = [
    { label: "Shop", href: "#shop" },
    { label: "Origins", href: "#origins" },
    { label: "About", href: "#about" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#C1272D]/95 backdrop-blur-md border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <motion.a
            href="#"
            className="flex items-center gap-3"
            whileHover={{ scale: 1.03 }}
          >
            <div className="relative h-12 w-12 overflow-hidden rounded-3xl border border-white/20 bg-white/10 shadow-sm">
              <img
                src="/logo.jpg"
                alt="Kean Bean logo"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-xl font-semibold text-white">
                Kean Bean
              </span>
              <span className="text-xs uppercase tracking-[0.25em] text-white/70">
                Specialty Coffee
              </span>
            </div>
          </motion.a>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-white text-sm font-medium transition-colors hover:text-[#FFF2F1]"
              >
                {link.label}
              </a>
            ))}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleCart}
              className="relative inline-flex h-12 items-center justify-center rounded-full bg-white/10 px-4 text-white transition-colors hover:bg-white/20"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="sr-only">Cart</span>
              <span className="ml-2 text-sm">Cart</span>
              <span className="absolute -top-2 -right-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#C1272D] text-xs font-bold shadow-sm">
                {cartCount}
              </span>
            </motion.button>
          </div>

          <button
            className="md:hidden flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden rounded-b-3xl bg-white/95 p-5 shadow-xl"
          >
            <div className="space-y-4">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block rounded-2xl px-4 py-3 text-sm font-medium text-[#C1272D] transition-colors hover:bg-[#FFEAEA] hover:text-[#991A20]"
                >
                  {link.label}
                </a>
              ))}

              <button
                onClick={toggleCart}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#C1272D] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#991A20]"
              >
                <ShoppingCart className="w-5 h-5" />
                Cart ({cartCount})
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
}
