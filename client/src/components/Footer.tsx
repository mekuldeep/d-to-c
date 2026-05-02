import { motion } from "framer-motion";
import { Instagram, Twitter, Share2, MessageCircle, Mail } from "lucide-react";
import { useState } from "react";

export function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail("");
    alert("Thank you for subscribing!");
  };

  return (
    <footer className="bg-secondary border-t border-border mt-20">
      <div className="container max-w-7xl mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="font-display text-xl font-bold text-accent-primary mb-4">
              LuxeMarket
            </h3>
            <p className="text-text-secondary text-sm leading-relaxed">
              Curated premium brands and luxury lifestyle products delivered to your door.
            </p>
          </motion.div>

          {/* Shop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <h4 className="font-semibold text-primary mb-4">Shop</h4>
            <ul className="space-y-2">
              {["Women", "Men", "Beauty", "Accessories", "Home", "Wellness", "Sale", "New Arrivals"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-text-secondary hover:text-accent-primary transition-colors text-sm"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </motion.div>

          {/* Help */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <h4 className="font-semibold text-primary mb-4">Help</h4>
            <ul className="space-y-2">
              {["Track Order", "Returns", "Sizing Guide", "Contact", "FAQs"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-text-secondary hover:text-accent-primary transition-colors text-sm"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <h4 className="font-semibold text-primary mb-4">Connect</h4>
            <div className="flex gap-4 mb-6">
              {[
                { icon: Instagram, href: "#" },
                { icon: Twitter, href: "#" },
                { icon: Share2, href: "#" },
                { icon: MessageCircle, href: "#" },
              ].map(({ icon: Icon, href }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 bg-tertiary rounded-lg hover:bg-accent-primary hover:text-background transition-colors"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-tertiary rounded-lg p-6 mb-12 border border-border"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-primary mb-1">
                Subscribe to Our Newsletter
              </h3>
              <p className="text-text-secondary text-sm">
                Get exclusive offers and updates delivered to your inbox.
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 md:flex-none px-4 py-2 bg-secondary border border-border rounded-lg text-primary placeholder-text-tertiary focus:outline-none focus:border-accent-primary"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="px-6 py-2 bg-accent-primary text-background rounded-lg font-semibold hover:bg-accent-secondary transition-colors flex items-center gap-2"
              >
                <Mail size={16} />
                Subscribe
              </motion.button>
            </form>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-text-tertiary text-sm">
              © 2024 LuxeMarket. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-text-tertiary text-xs">Accepted Payments:</span>
              <div className="flex gap-3">
                {["Visa", "Mastercard", "UPI", "Razorpay"].map((method) => (
                  <div
                    key={method}
                    className="px-3 py-1 bg-tertiary border border-border rounded text-xs text-text-secondary font-mono"
                  >
                    {method}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
