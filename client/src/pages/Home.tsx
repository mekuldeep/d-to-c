import { motion } from "framer-motion";
import { ChevronDown, ArrowRight, Star, TrendingUp, ShieldCheck, RotateCcw, Truck } from "lucide-react";
import { useState, useEffect } from "react";
import { ProductCard } from "@/components/ProductCard";
import { products, getBestsellers, getNewArrivals } from "@/lib/data/products";
import { categories } from "@/lib/data/categories";
import { testimonials } from "@/lib/data/testimonials";

const heroSlides = [
  {
    id: 1,
    tag: "New Season",
    title: "Elevate Your",
    accent: "Wardrobe",
    sub: "Curated premium fashion for the discerning Indian shopper. Quality meets style.",
    cta: "Shop Women",
    href: "/category/women",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80",
  },
  {
    id: 2,
    tag: "Bestsellers",
    title: "Dress With",
    accent: "Confidence",
    sub: "Handpicked men's styles crafted for the modern professional and beyond.",
    cta: "Shop Men",
    href: "/category/men",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1200&q=80",
  },
  {
    id: 3,
    tag: "Up to 40% Off",
    title: "Premium Beauty",
    accent: "Awaits You",
    sub: "Luxury skincare, fragrances, and beauty essentials at unbeatable prices.",
    cta: "Shop Beauty",
    href: "/category/beauty",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1200&q=80",
  },
];

const trustBadges = [
  { icon: Truck, title: "Free Shipping", sub: "On orders ₹999+" },
  { icon: RotateCcw, title: "Easy Returns", sub: "30-day return policy" },
  { icon: ShieldCheck, title: "100% Authentic", sub: "Verified genuine products" },
  { icon: Star, title: "Top Rated", sub: "4.8★ from 50k+ reviews" },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [timeLeft, setTimeLeft] = useState({ hours: 11, minutes: 30, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide((s) => (s + 1) % heroSlides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const slide = heroSlides[currentSlide];

  return (
    <div className="w-full bg-[#FAFAFA]">
      {/* ── Hero ── */}
      <section className="relative w-full h-[90vh] min-h-[560px] overflow-hidden">
        {heroSlides.map((s, i) => (
          <motion.div
            key={s.id}
            initial={false}
            animate={{ opacity: i === currentSlide ? 1 : 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-transparent" />
          </motion.div>
        ))}

        {/* Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="container max-w-7xl mx-auto px-4">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-xl"
            >
              <span className="inline-block px-3 py-1 bg-[#B5451B] text-white text-xs font-semibold rounded-full mb-4 uppercase tracking-widest">
                {slide.tag}
              </span>
              <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-tight mb-4">
                {slide.title}
                <br />
                <span className="text-[#F4A57B]">{slide.accent}</span>
              </h1>
              <p className="text-white/80 text-lg mb-8 leading-relaxed">{slide.sub}</p>
              <div className="flex flex-wrap gap-4">
                <motion.a
                  href={slide.href}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-8 py-3.5 bg-white text-[#1A1A1A] rounded-lg font-semibold flex items-center gap-2 hover:bg-[#F5F5F5] transition-colors shadow-lg"
                >
                  {slide.cta} <ArrowRight size={17} />
                </motion.a>
                <motion.a
                  href="/products"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-8 py-3.5 border-2 border-white/60 text-white rounded-lg font-semibold hover:bg-white/10 transition-colors"
                >
                  Browse All
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === currentSlide ? "w-8 bg-white" : "w-2 bg-white/40"}`}
            />
          ))}
        </div>

        {/* Scroll cue */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 right-8 z-10"
        >
          <ChevronDown size={28} className="text-white/70" />
        </motion.div>
      </section>

      {/* ── Trust Badges ── */}
      <section className="bg-white border-y border-[#E8E8E8]">
        <div className="container max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustBadges.map((badge, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.08 }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-[#FDF0EB] rounded-xl flex items-center justify-center shrink-0">
                  <badge.icon size={20} className="text-[#B5451B]" />
                </div>
                <div>
                  <p className="text-[#1A1A1A] text-sm font-semibold">{badge.title}</p>
                  <p className="text-[#888] text-xs">{badge.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="py-20">
        <div className="container max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-[#B5451B] text-sm font-semibold uppercase tracking-widest mb-2">Explore</p>
            <h2 className="font-display text-4xl font-bold text-[#1A1A1A]">Shop by Category</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {categories.map((cat, i) => (
              <motion.a
                key={cat.id}
                href={`/category/${cat.slug}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.07 }}
                className={`relative rounded-2xl overflow-hidden group cursor-pointer ${i === 0 ? "md:col-span-2 h-72" : "h-56"}`}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-5">
                  <h3 className="font-display text-2xl font-bold text-white mb-1">{cat.name}</h3>
                  <p className="text-white/70 text-sm flex items-center gap-1">
                    {cat.itemCount}+ products <ArrowRight size={13} />
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bestsellers ── */}
      <section className="py-20 bg-white">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[#B5451B] text-sm font-semibold uppercase tracking-widest mb-2 flex items-center gap-1.5">
                <TrendingUp size={14} /> Bestsellers
              </p>
              <h2 className="font-display text-4xl font-bold text-[#1A1A1A]">Customer Favourites</h2>
            </div>
            <a href="/products?bestseller=true" className="text-[#B5451B] text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
              View All <ArrowRight size={15} />
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {getBestsellers().slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Flash Sale ── */}
      <section className="py-16 bg-[#1A1A1A]">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-[#B5451B] text-sm font-semibold uppercase tracking-widest mb-2">Limited Time</p>
              <h2 className="font-display text-5xl font-bold text-white mb-2">Festive Sale</h2>
              <p className="text-white/60 text-lg">Up to 40% off on selected items</p>
            </motion.div>

            <div className="flex gap-4">
              {[
                { label: "Hours", value: timeLeft.hours },
                { label: "Mins", value: timeLeft.minutes },
                { label: "Secs", value: timeLeft.seconds },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <motion.div
                    key={item.value}
                    initial={{ rotateX: 45, opacity: 0.5 }}
                    animate={{ rotateX: 0, opacity: 1 }}
                    className="bg-white/10 border border-white/20 rounded-xl px-5 py-3 mb-1 min-w-[64px]"
                  >
                    <p className="text-white font-bold text-3xl font-mono">{String(item.value).padStart(2, "0")}</p>
                  </motion.div>
                  <p className="text-white/50 text-xs uppercase tracking-wider">{item.label}</p>
                </div>
              ))}
            </div>

            <motion.a
              href="/products?sale=true"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3.5 bg-[#B5451B] text-white rounded-lg font-semibold hover:bg-[#D4622E] transition-colors whitespace-nowrap shadow-lg"
            >
              Shop the Sale
            </motion.a>
          </div>
        </div>
      </section>

      {/* ── New Arrivals ── */}
      <section className="py-20">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[#B5451B] text-sm font-semibold uppercase tracking-widest mb-2">Fresh In</p>
              <h2 className="font-display text-4xl font-bold text-[#1A1A1A]">Just Arrived</h2>
            </div>
            <a href="/products?new=true" className="text-[#B5451B] text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
              View All <ArrowRight size={15} />
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {getNewArrivals().slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Promo Banner ── */}
      <section className="py-16 bg-[#FDF0EB]">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Women's Collection",
                sub: "New season, new you",
                cta: "Shop Now",
                href: "/category/women",
                img: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80",
              },
              {
                title: "Men's Essentials",
                sub: "Built for every occasion",
                cta: "Explore",
                href: "/category/men",
                img: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=600&q=80",
              },
            ].map((item, i) => (
              <motion.a
                key={i}
                href={item.href}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative h-64 rounded-2xl overflow-hidden group"
              >
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-center p-8">
                  <h3 className="font-display text-3xl font-bold text-white mb-1">{item.title}</h3>
                  <p className="text-white/70 mb-4">{item.sub}</p>
                  <span className="inline-flex items-center gap-1.5 px-5 py-2 bg-white text-[#1A1A1A] rounded-lg text-sm font-semibold w-fit group-hover:bg-[#B5451B] group-hover:text-white transition-colors">
                    {item.cta} <ArrowRight size={14} />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 bg-white">
        <div className="container max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-[#B5451B] text-sm font-semibold uppercase tracking-widest mb-2">Reviews</p>
            <h2 className="font-display text-4xl font-bold text-[#1A1A1A]">What Customers Say</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#FAFAFA] border border-[#EFEFEF] rounded-2xl p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={15} className="fill-[#C4922A] text-[#C4922A]" />
                  ))}
                </div>
                <p className="text-[#444] text-sm leading-relaxed mb-5 italic">"{t.review}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#B5451B] rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-[#1A1A1A] font-semibold text-sm">{t.customerName}</p>
                    <p className="text-[#999] text-xs">{t.productName}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Instagram ── */}
      <section className="py-20 bg-[#FAFAFA]">
        <div className="container max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <p className="text-[#B5451B] text-sm font-semibold uppercase tracking-widest mb-2">@luxemarket</p>
            <h2 className="font-display text-3xl font-bold text-[#1A1A1A]">Style Inspiration</h2>
          </motion.div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {[
              "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=300&q=80",
              "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=300&q=80",
              "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=300&q=80",
              "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=300&q=80",
              "https://images.unsplash.com/photo-1550614000-4895a10e1bfd?w=300&q=80",
              "https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&q=80",
            ].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="aspect-square rounded-xl overflow-hidden group"
              >
                <img src={src} alt="Style" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
