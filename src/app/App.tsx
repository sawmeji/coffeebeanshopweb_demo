import { Navbar } from "./components/Navbar";
import { CartDrawer } from "./components/CartDrawer";
import { Hero } from "./components/Hero";
import { FeaturedBeans } from "./components/FeaturedBeans";
import { CoffeeOrigins } from "./components/CoffeeOrigins";
import { BrewingMethods } from "./components/BrewingMethods";
import { BestSellers } from "./components/BestSellers";
import { Subscription } from "./components/Subscription";
import { Testimonials } from "./components/Testimonials";
import { About } from "./components/About";
import { SocialGallery } from "./components/SocialGallery";
import { Newsletter } from "./components/Newsletter";
import { Footer } from "./components/Footer";
import { CartProvider } from "./context/CartContext";

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-[#FFF5F5]">
        <Navbar />
        <CartDrawer />
        <Hero />
        <FeaturedBeans />
        <CoffeeOrigins />
        <BrewingMethods />
        <BestSellers />

        <Testimonials />
        <About />
        <SocialGallery />
        <Newsletter />
        <Footer />
      </div>
    </CartProvider>
  );
}
