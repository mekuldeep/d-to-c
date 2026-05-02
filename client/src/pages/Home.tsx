import { motion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { ProductCard } from "@/components/ProductCard";
import { products, getBestsellers, getNewArrivals } from "@/lib/data/products";
import { categories } from "@/lib/data/categories";
import { testimonials } from "@/lib/data/testimonials";

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 30,
    seconds: 0,
  });

  // Countdown timer
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden gradient-mesh">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-30">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-20 left-20 w-72 h-72 bg-accent-primary/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-20 right-20 w-96 h-96 bg-vibrant-teal/10 rounded-full blur-3xl"
          />
        </div>

        <div className="container max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h1
                className="font-display text-5xl md:text-7xl font-bold text-primary mb-6 leading-tight"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.span variants={itemVariants} className="block">
                  Where Style
                </motion.span>
                <motion.span variants={itemVariants} className="block text-accent-primary">
                  Meets Substance
                </motion.span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-text-secondary text-lg mb-8 max-w-md"
              >
                Curated premium brands, delivered to your door. Experience luxury shopping like never before.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="flex gap-4"
              >
                <motion.a
                  href="/products"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-accent-primary text-background rounded-lg font-semibold hover:bg-accent-secondary transition-colors flex items-center gap-2"
                >
                  Explore Collection
                  <ArrowRight size={18} />
                </motion.a>
                <motion.a
                  href="/products?new=true"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 border border-accent-primary text-accent-primary rounded-lg font-semibold hover:bg-accent-primary hover:text-background transition-colors"
                >
                  New Arrivals
                </motion.a>
              </motion.div>
            </motion.div>

            {/* Right - Floating Product Card */}
            <motion.div
              initial={{ opacity: 0, x: 50, rotate: -5 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block"
            >
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="bg-secondary border border-border rounded-2xl overflow-hidden shadow-2xl shadow-accent-primary/20"
              >
                <div className="aspect-[3/4] bg-tertiary overflow-hidden">
                  <img
                    src={products[0].images[0]}
                    alt={products[0].name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="text-accent-muted text-xs font-mono uppercase mb-1">
                    {products[0].brand}
                  </p>
                  <h3 className="text-primary font-display font-semibold mb-2">
                    {products[0].name}
                  </h3>
                  <p className="text-accent-primary font-mono font-bold">
                    ₹{products[0].price.toLocaleString("en-IN")}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown size={32} className="text-accent-primary" />
        </motion.div>
      </section>

      {/* Trust Badges */}
      <section className="border-y border-border bg-secondary/50">
        <div className="container max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { title: "Free Shipping ₹999+", icon: "📦" },
              { title: "Easy 30-day Returns", icon: "↩️" },
              { title: "100% Authentic", icon: "✓" },
              { title: "Secure Payments", icon: "🔒" },
            ].map((badge, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl mb-2">{badge.icon}</div>
                <p className="text-text-secondary text-sm font-medium">{badge.title}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-20">
        <div className="container max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-display text-4xl font-bold text-primary mb-12 text-center"
          >
            Shop by Category
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <motion.a
                key={cat.id}
                href={`/category/${cat.slug}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="relative h-64 rounded-lg overflow-hidden group cursor-pointer"
              >
                <div className="absolute inset-0 bg-tertiary">
                  <div className="w-full h-full bg-gradient-to-br from-accent-primary/20 to-transparent" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="text-center"
                  >
                    <p className="font-display text-3xl font-bold text-primary">
                      {cat.name}
                    </p>
                    <p className="text-text-secondary text-sm mt-2">
                      {cat.description}
                    </p>
                  </motion.div>
                </div>
                <motion.div
                  className="absolute inset-0 border-2 border-accent-primary rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="py-20 bg-secondary/30">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="font-display text-4xl font-bold text-primary"
            >
              Bestsellers
            </motion.h2>
            <motion.a
              href="/products?bestseller=true"
              whileHover={{ x: 5 }}
              className="text-accent-primary font-semibold flex items-center gap-2"
            >
              View All
              <ArrowRight size={18} />
            </motion.a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {getBestsellers()
              .slice(0, 4)
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
        </div>
      </section>

      {/* Flash Sale Banner */}
      <section className="py-16 bg-gradient-to-r from-accent-primary/20 via-vibrant-violet/20 to-vibrant-teal/20 border-y border-border">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-2">
                Festive Sale
              </h2>
              <p className="text-accent-primary text-xl font-semibold">
                Up to 40% Off
              </p>
            </motion.div>

            {/* Countdown Timer */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex gap-4"
            >
              {[
                { label: "Days", value: timeLeft.days },
                { label: "Hours", value: timeLeft.hours },
                { label: "Minutes", value: timeLeft.minutes },
                { label: "Seconds", value: timeLeft.seconds },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <motion.div
                    key={`${item.label}-${item.value}`}
                    initial={{ rotateX: 90 }}
                    animate={{ rotateX: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-secondary border border-border rounded-lg px-4 py-2 mb-2"
                  >
                    <p className="font-mono font-bold text-accent-primary text-2xl">
                      {String(item.value).padStart(2, "0")}
                    </p>
                  </motion.div>
                  <p className="text-text-tertiary text-xs font-mono uppercase">
                    {item.label}
                  </p>
                </div>
              ))}
            </motion.div>

            <motion.a
              href="/products?sale=true"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-accent-primary text-background rounded-lg font-semibold hover:bg-accent-secondary transition-colors whitespace-nowrap"
            >
              Shop the Sale
            </motion.a>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-20">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="font-display text-4xl font-bold text-primary"
            >
              Just Arrived
            </motion.h2>
            <motion.a
              href="/products?new=true"
              whileHover={{ x: 5 }}
              className="text-accent-primary font-semibold flex items-center gap-2"
            >
              View All
              <ArrowRight size={18} />
            </motion.a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {getNewArrivals()
              .slice(0, 4)
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-secondary/30">
        <div className="container max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-display text-4xl font-bold text-primary mb-12 text-center"
          >
            What Our Customers Say
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((testimonial, i) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
                className="bg-secondary border border-border rounded-lg p-6"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-accent-primary text-lg">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-text-secondary mb-4 italic">
                  "{testimonial.review}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent-primary rounded-full flex items-center justify-center text-background font-bold text-sm">
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="text-primary font-semibold text-sm">
                      {testimonial.customerName}
                    </p>
                    <p className="text-text-tertiary text-xs">
                      {testimonial.productName}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Strip */}
      <section className="py-20">
        <div className="container max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-display text-2xl font-bold text-primary mb-8 text-center"
          >
            Follow Our Story @luxemarket
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="aspect-square bg-tertiary rounded-lg overflow-hidden group cursor-pointer"
              >
                <div className="w-full h-full bg-gradient-to-br from-accent-primary/20 to-vibrant-teal/20 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg
                      className="w-8 h-8 text-accent-primary"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
