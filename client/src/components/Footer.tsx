import { motion } from "framer-motion";
import { Instagram, Twitter, Youtube, Facebook, Mail, ArrowRight, Shirt } from "lucide-react";
import { useState } from "react";

export function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail("");
    alert("Thank you for subscribing! 🎉");
  };

  const shopLinks = [
    { label: "Women", href: "/category/women" },
    { label: "Men", href: "/category/men" },
    { label: "Beauty", href: "/category/beauty" },
    { label: "Accessories", href: "/category/accessories" },
    { label: "Home & Living", href: "/category/home-living" },
    { label: "Wellness", href: "/category/wellness" },
    { label: "Sale", href: "/products?sale=true" },
    { label: "New Arrivals", href: "/products?new=true" },
  ];

  const helpLinks = [
    { label: "Track Order", href: "/orders" },
    { label: "Returns & Exchanges", href: "#" },
    { label: "Sizing Guide", href: "#" },
    { label: "Contact Us", href: "#" },
    { label: "FAQs", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ];

  const socials = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  return (
    <footer className="bg-[#1A1A1A] text-white mt-0">
      {/* Newsletter Strip */}
      <div className="bg-[#B5451B]">
        <div className="container max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-white mb-1">
                Get Exclusive Offers
              </h3>
              <p className="text-white/80 text-sm">
                Subscribe and be the first to know about new arrivals and deals.
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-2 w-full md:w-auto md:min-w-[360px]">
              <div className="relative flex-1">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" />
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-9 pr-4 py-3 bg-white/15 border border-white/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white focus:bg-white/20 transition-all text-sm"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="px-5 py-3 bg-white text-[#B5451B] rounded-lg font-semibold hover:bg-[#FDF0EB] transition-colors text-sm whitespace-nowrap flex items-center gap-1.5"
              >
                Subscribe <ArrowRight size={15} />
              </motion.button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 bg-[#B5451B] rounded-lg flex items-center justify-center">
                <Shirt size={18} className="text-white" />
              </div>
              <span className="font-display text-xl font-bold text-white">LuxeMarket</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              India's premium fashion destination. Curated brands, authentic products, delivered with care.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ scale: 1.15, y: -2 }}
                  aria-label={label}
                  className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#B5451B] transition-colors"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Shop</h4>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/50 hover:text-white transition-colors text-sm hover:pl-1 transition-all duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Help</h4>
            <ul className="space-y-3">
              {helpLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/50 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li>📧 support@luxemarket.in</li>
              <li>📞 1800-123-4567 (Toll Free)</li>
              <li>🕐 Mon–Sat, 9 AM – 7 PM</li>
              <li className="pt-2 text-white/30 text-xs">
                LuxeMarket India Pvt. Ltd.<br />
                Mumbai, Maharashtra 400001
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">© 2025 LuxeMarket. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <span className="text-white/30 text-xs">Accepted Payments:</span>
            {["Visa", "Mastercard", "UPI", "PhonePe", "Razorpay"].map((method) => (
              <span
                key={method}
                className="px-2.5 py-1 bg-white/10 border border-white/10 rounded text-[11px] text-white/50 font-medium"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
