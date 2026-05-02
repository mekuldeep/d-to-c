import { useParams } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, SlidersHorizontal } from "lucide-react";
import { useState, useMemo } from "react";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/data/products";
import { categories, getCategoryBySlug } from "@/lib/data/categories";
import NotFound from "./NotFound";

const subFilters: Record<string, string[]> = {
  women: ["All", "Ethnic Wear", "Western", "Knitwear", "Outerwear", "Casual"],
  men: ["All", "Formal", "Casual", "Footwear", "Accessories", "Fragrance"],
  beauty: ["All", "Skincare", "Fragrance", "Makeup", "Hair Care"],
  accessories: ["All", "Bags", "Jewelry", "Watches", "Belts"],
  "home-living": ["All", "Furniture", "Bedding", "Decor"],
  wellness: ["All", "Fitness", "Meditation", "Aromatherapy", "Nutrition"],
};

export default function Category() {
  const { slug } = useParams<{ slug: string }>();
  const [activeFilter, setActiveFilter] = useState("All");
  const [sortBy, setSortBy] = useState("relevance");

  const category = getCategoryBySlug(slug || "");
  if (!category) return <NotFound />;

  const filters = subFilters[slug || ""] || ["All"];

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.category === slug);
    if (activeFilter !== "All") {
      const f = activeFilter.toLowerCase().replace(" ", "-");
      list = list.filter((p) => p.subcategory === f || p.subcategory.includes(f.split("-")[0]));
    }
    switch (sortBy) {
      case "price-low": list.sort((a, b) => a.price - b.price); break;
      case "price-high": list.sort((a, b) => b.price - a.price); break;
      case "newest": list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
      case "rating": list.sort((a, b) => b.rating - a.rating); break;
    }
    return list;
  }, [slug, activeFilter, sortBy]);

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Hero Banner */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="container max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-white/70 text-sm font-medium tracking-widest uppercase mb-2">
                <a href="/" className="hover:text-white transition-colors">Home</a>
                <span className="mx-2">/</span>
                {category.name}
              </p>
              <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-2">
                {category.name}
              </h1>
              <p className="text-white/80 text-lg max-w-md">{category.description}</p>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 py-10">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          {/* Sub-category pills */}
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                  activeFilter === f
                    ? "bg-[#B5451B] text-white border-[#B5451B]"
                    : "bg-white text-[#555] border-[#E8E8E8] hover:border-[#B5451B] hover:text-[#B5451B]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <p className="text-[#555] text-sm">{filtered.length} products</p>
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={16} className="text-[#999]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm text-[#333] bg-white border border-[#E8E8E8] rounded-lg px-3 py-2 focus:outline-none focus:border-[#B5451B]"
              >
                <option value="relevance">Relevance</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest First</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-3xl mb-3">👗</p>
            <h2 className="text-xl font-semibold text-[#1A1A1A] mb-2">No products found</h2>
            <p className="text-[#555] mb-6">Try a different filter or explore all products.</p>
            <a
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#B5451B] text-white rounded-lg font-medium hover:bg-[#D4622E] transition-colors"
            >
              Browse All <ArrowRight size={16} />
            </a>
          </motion.div>
        )}

        {/* Other Categories */}
        <div className="mt-20 pt-10 border-t border-[#E8E8E8]">
          <h2 className="font-display text-3xl font-bold text-[#1A1A1A] mb-6">Explore More</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories
              .filter((c) => c.slug !== slug)
              .slice(0, 5)
              .map((cat, i) => (
                <motion.a
                  key={cat.id}
                  href={`/category/${cat.slug}`}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="group relative h-40 rounded-xl overflow-hidden"
                >
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400" />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <p className="text-white font-display text-xl font-bold">{cat.name}</p>
                    <p className="text-white/70 text-xs mt-1">{cat.itemCount}+ items</p>
                  </div>
                </motion.a>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
