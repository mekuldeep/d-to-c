import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, X, ChevronDown, Search } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/data/products";
import { categories } from "@/lib/data/categories";

type SortOption = "relevance" | "price-low" | "price-high" | "newest" | "bestselling" | "rating";

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState([0, 20000]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState<SortOption>("relevance");
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  const itemsPerPage = 12;

  const brands = useMemo(() => Array.from(new Set(products.map((p) => p.brand))).sort(), []);

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      const catOk = !selectedCategory || p.category === selectedCategory;
      const brandOk = !selectedBrand || p.brand === selectedBrand;
      const priceOk = p.price >= priceRange[0] && p.price <= priceRange[1];
      const ratingOk = p.rating >= minRating;
      const searchOk = !searchTerm || p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.brand.toLowerCase().includes(searchTerm.toLowerCase());
      return catOk && brandOk && priceOk && ratingOk && searchOk;
    });

    switch (sortBy) {
      case "price-low": list.sort((a, b) => a.price - b.price); break;
      case "price-high": list.sort((a, b) => b.price - a.price); break;
      case "newest": list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
      case "bestselling": list.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0)); break;
      case "rating": list.sort((a, b) => b.rating - a.rating); break;
    }
    return list;
  }, [selectedCategory, selectedBrand, priceRange, minRating, sortBy, searchTerm]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const hasFilters = !!(selectedCategory || selectedBrand || priceRange[0] > 0 || priceRange[1] < 20000 || minRating > 0);

  const clearFilters = () => {
    setSelectedCategory(null); setSelectedBrand(null);
    setPriceRange([0, 20000]); setMinRating(0);
    setSortBy("relevance"); setCurrentPage(1); setSearchTerm("");
  };

  const FilterPanel = () => (
    <div className="bg-white border border-[#E8E8E8] rounded-2xl p-6 sticky top-28">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-[#1A1A1A] text-base">Filters</h3>
        {hasFilters && (
          <button onClick={clearFilters} className="text-[#B5451B] text-xs font-semibold hover:underline">
            Reset all
          </button>
        )}
      </div>

      {/* Category */}
      <div className="mb-6 pb-6 border-b border-[#F0F0F0]">
        <h4 className="font-semibold text-[#1A1A1A] mb-3 text-sm">Category</h4>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label key={cat.id} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedCategory === cat.slug}
                onChange={() => { setSelectedCategory(selectedCategory === cat.slug ? null : cat.slug); setCurrentPage(1); }}
                className="w-4 h-4 rounded border-[#DDD] accent-[#B5451B]"
              />
              <span className="text-[#555] text-sm group-hover:text-[#1A1A1A] transition-colors">{cat.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div className="mb-6 pb-6 border-b border-[#F0F0F0]">
        <h4 className="font-semibold text-[#1A1A1A] mb-3 text-sm">Brand</h4>
        <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
          {brands.map((brand) => (
            <label key={brand} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedBrand === brand}
                onChange={() => { setSelectedBrand(selectedBrand === brand ? null : brand); setCurrentPage(1); }}
                className="w-4 h-4 rounded border-[#DDD] accent-[#B5451B]"
              />
              <span className="text-[#555] text-sm group-hover:text-[#1A1A1A] transition-colors">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="mb-6 pb-6 border-b border-[#F0F0F0]">
        <h4 className="font-semibold text-[#1A1A1A] mb-3 text-sm">Price Range</h4>
        <input type="range" min="0" max="20000" value={priceRange[1]}
          onChange={(e) => { setPriceRange([priceRange[0], parseInt(e.target.value)]); setCurrentPage(1); }}
          className="w-full accent-[#B5451B]"
        />
        <div className="flex justify-between text-xs text-[#888] mt-1">
          <span>₹0</span>
          <span className="text-[#B5451B] font-semibold">Up to ₹{priceRange[1].toLocaleString()}</span>
        </div>
      </div>

      {/* Rating */}
      <div>
        <h4 className="font-semibold text-[#1A1A1A] mb-3 text-sm">Min Rating</h4>
        <div className="space-y-2">
          {[4, 3, 2].map((rating) => (
            <label key={rating} className="flex items-center gap-2.5 cursor-pointer group">
              <input type="radio" name="rating" checked={minRating === rating}
                onChange={() => { setMinRating(minRating === rating ? 0 : rating); setCurrentPage(1); }}
                className="w-4 h-4 accent-[#B5451B]"
              />
              <span className="text-[#555] text-sm group-hover:text-[#1A1A1A] transition-colors">
                {"★".repeat(rating)}{"☆".repeat(5 - rating)} & above
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-6">
      <div className="container max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <p className="text-[#999] text-sm mb-1">
            <a href="/" className="hover:text-[#B5451B]">Home</a> / All Products
          </p>
          <h1 className="font-display text-4xl font-bold text-[#1A1A1A] mb-1">Our Collection</h1>
          <p className="text-[#666]">{filteredProducts.length} premium products</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="hidden lg:block">
            <FilterPanel />
          </div>

          {/* Products */}
          <div className="lg:col-span-3">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 bg-white border border-[#E8E8E8] rounded-xl p-3.5">
              {/* Search */}
              <div className="relative flex-1 min-w-[180px]">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#AAA]" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-8 pr-3 py-2 bg-[#F5F5F5] rounded-lg text-sm text-[#1A1A1A] placeholder-[#AAA] focus:outline-none focus:ring-1 focus:ring-[#B5451B]"
                />
              </div>

              <div className="flex items-center gap-2">
                {/* Mobile filter */}
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center gap-1.5 px-3 py-2 bg-[#F5F5F5] border border-[#E8E8E8] rounded-lg text-sm text-[#555]"
                >
                  <SlidersHorizontal size={14} /> Filters
                  {hasFilters && <span className="w-4 h-4 bg-[#B5451B] text-white rounded-full text-[10px] font-bold flex items-center justify-center">!</span>}
                </button>

                {/* Sort */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => { setSortBy(e.target.value as SortOption); setCurrentPage(1); }}
                    className="pl-3 pr-8 py-2 bg-[#F5F5F5] border border-[#E8E8E8] rounded-lg text-sm text-[#555] appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#B5451B]"
                  >
                    <option value="relevance">Relevance</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="newest">Newest</option>
                    <option value="bestselling">Bestselling</option>
                    <option value="rating">Top Rated</option>
                  </select>
                  <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 text-[#AAA] pointer-events-none" />
                </div>

                {hasFilters && (
                  <button onClick={clearFilters} className="flex items-center gap-1 text-xs text-[#B5451B] hover:underline">
                    <X size={12} /> Clear
                  </button>
                )}
              </div>
            </div>

            {/* Mobile Filters */}
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                className="lg:hidden mb-6 bg-white border border-[#E8E8E8] rounded-2xl p-5"
              >
                <FilterPanel />
              </motion.div>
            )}

            {/* Active filter tags */}
            {hasFilters && (
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedCategory && (
                  <span className="flex items-center gap-1 px-3 py-1 bg-[#FDF0EB] text-[#B5451B] rounded-full text-xs font-medium">
                    {categories.find(c => c.slug === selectedCategory)?.name}
                    <button onClick={() => setSelectedCategory(null)}><X size={11} /></button>
                  </span>
                )}
                {selectedBrand && (
                  <span className="flex items-center gap-1 px-3 py-1 bg-[#FDF0EB] text-[#B5451B] rounded-full text-xs font-medium">
                    {selectedBrand}
                    <button onClick={() => setSelectedBrand(null)}><X size={11} /></button>
                  </span>
                )}
              </div>
            )}

            {/* Grid */}
            {paginatedProducts.length > 0 ? (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5 mb-10">
                  {paginatedProducts.map((product, i) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: i * 0.04 }}
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mb-12">
                    {[...Array(totalPages)].map((_, i) => (
                      <button
                        key={i + 1}
                        onClick={() => { setCurrentPage(i + 1); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                        className={`w-9 h-9 rounded-lg text-sm font-semibold transition-all ${
                          currentPage === i + 1
                            ? "bg-[#B5451B] text-white shadow-md"
                            : "bg-white border border-[#E8E8E8] text-[#555] hover:border-[#B5451B] hover:text-[#B5451B]"
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-20">
                <p className="text-4xl mb-4">🔍</p>
                <h2 className="text-xl font-semibold text-[#1A1A1A] mb-2">No products found</h2>
                <p className="text-[#666] mb-6">Try adjusting your filters or search term.</p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-2.5 bg-[#B5451B] text-white rounded-lg font-medium hover:bg-[#D4622E] transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
