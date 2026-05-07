import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#111111] text-[#FFF2F1] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl mb-4">Specialty Beans</h3>
            <p className="text-[#F7D3D6] text-sm leading-relaxed">
              Premium specialty coffee delivered fresh to your door. Ethically sourced, expertly roasted.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-lg">Shop</h4>
            <ul className="space-y-2 text-[#F7D3D6]">
              <li><a href="#" className="hover:text-white transition-colors">All Coffees</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Light Roast</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Medium Roast</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Dark Roast</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Subscriptions</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-lg">Company</h4>
            <ul className="space-y-2 text-[#F7D3D6]">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Our Roasters</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Wholesale</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-lg">Visit Us</h4>
            <ul className="space-y-3 text-[#F7D3D6] text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>123 Coffee Street<br />San Francisco, CA 94102</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                <span>(415) 555-BEAN</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                <span>hello@specialtybeans.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#C1272D] flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex gap-6">
            <a href="#" className="text-[#F7D3D6] hover:text-white transition-colors">
              <Instagram className="w-6 h-6" />
            </a>
            <a href="#" className="text-[#F7D3D6] hover:text-white transition-colors">
              <Facebook className="w-6 h-6" />
            </a>
            <a href="#" className="text-[#F7D3D6] hover:text-white transition-colors">
              <Twitter className="w-6 h-6" />
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-[#F7D3D6]">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Shipping & Returns</a>
          </div>

          <p className="text-sm text-[#F7D3D6]">
            © 2026 Specialty Beans. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
