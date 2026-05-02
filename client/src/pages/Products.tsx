import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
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

  const itemsPerPage = 12;

  // Get unique brands
  const brands = useMemo(() => {
    const uniqueBrands = new Set(products.map((p) => p.brand));
    return Array.from(uniqueBrands).sort();
  }, []);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = products.filter((product) => {
      const categoryMatch = !selectedCategory || product.category === selectedCategory;
      const brandMatch = !selectedBrand || product.brand === selectedBrand;
      const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
      const ratingMatch = product.rating >= minRating;

      return categoryMatch && brandMatch && priceMatch && ratingMatch;
    });

    // Sort
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case "bestselling":
        filtered.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return filtered;
  }, [selectedCategory, selectedBrand, priceRange, minRating, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleClearFilters = () => {
    setSelectedCategory(null);
    setSelectedBrand(null);
    setPriceRange([0, 20000]);
    setMinRating(0);
    setSortBy("relevance");
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-background pt-8">
      <div className="container max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-8"
        >
          <h1 className="font-display text-4xl font-bold text-primary mb-2">
            Our Collection
          </h1>
          <p className="text-text-secondary">
            Discover {filteredProducts.length} premium products
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar - Desktop */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="hidden lg:block"
          >
            <div className="bg-secondary border border-border rounded-lg p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-primary">Filters</h3>
                {(selectedCategory ||
                  selectedBrand ||
                  priceRange[0] > 0 ||
                  priceRange[1] < 20000 ||
                  minRating > 0) && (
                  <button
                    onClick={handleClearFilters}
                    className="text-accent-primary text-xs font-semibold hover:text-accent-secondary transition-colors"
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* Category Filter */}
              <div className="mb-6 pb-6 border-b border-border">
                <h4 className="font-semibold text-primary mb-3 text-sm">Category</h4>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedCategory === cat.slug}
                        onChange={() =>
                          setSelectedCategory(
                            selectedCategory === cat.slug ? null : cat.slug
                          )
                        }
                        className="w-4 h-4 rounded border-border bg-tertiary checked:bg-accent-primary"
                      />
                      <span className="text-text-secondary text-sm">{cat.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Brand Filter */}
              <div className="mb-6 pb-6 border-b border-border">
                <h4 className="font-semibold text-primary mb-3 text-sm">Brand</h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {brands.map((brand) => (
                    <label key={brand} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedBrand === brand}
                        onChange={() =>
                          setSelectedBrand(selectedBrand === brand ? null : brand)
                        }
                        className="w-4 h-4 rounded border-border bg-tertiary checked:bg-accent-primary"
                      />
                      <span className="text-text-secondary text-sm">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-6 pb-6 border-b border-border">
                <h4 className="font-semibold text-primary mb-3 text-sm">Price Range</h4>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="20000"
                    value={priceRange[0]}
                    onChange={(e) =>
                      setPriceRange([parseInt(e.target.value), priceRange[1]])
                    }
                    className="w-full"
                  />
                  <input
                    type="range"
                    min="0"
                    max="20000"
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([priceRange[0], parseInt(e.target.value)])
                    }
                    className="w-full"
                  />
                  <p className="text-text-secondary text-xs">
                    ₹{priceRange[0].toLocaleString()} - ₹{priceRange[1].toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Rating Filter */}
              <div>
                <h4 className="font-semibold text-primary mb-3 text-sm">Rating</h4>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map((rating) => (
                    <label key={rating} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="rating"
                        checked={minRating === rating}
                        onChange={() => setMinRating(minRating === rating ? 0 : rating)}
                        className="w-4 h-4"
                      />
                      <span className="text-text-secondary text-sm">
                        {rating}★ & above
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Sort Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-center justify-between mb-8 bg-secondary border border-border rounded-lg p-4"
            >
              <p className="text-text-secondary text-sm">
                Showing {paginatedProducts.length} of {filteredProducts.length} products
              </p>

              <div className="flex gap-4">
                {/* Mobile Filter Toggle */}
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden px-4 py-2 bg-tertiary border border-border rounded-lg text-text-secondary hover:bg-border transition-colors text-sm"
                >
                  Filters
                </button>

                {/* Sort Dropdown */}
                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value as SortOption);
                    setCurrentPage(1);
                  }}
                  className="px-4 py-2 bg-tertiary border border-border rounded-lg text-text-secondary hover:bg-border transition-colors text-sm appearance-none cursor-pointer"
                >
                  <option value="relevance">Relevance</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest</option>
                  <option value="bestselling">Bestselling</option>
                  <option value="rating">Rating</option>
                </select>
              </div>
            </motion.div>

            {/* Mobile Filters */}
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="lg:hidden mb-8 bg-secondary border border-border rounded-lg p-6 space-y-6"
              >
                {/* Category Filter */}
                <div>
                  <h4 className="font-semibold text-primary mb-3 text-sm">Category</h4>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedCategory === cat.slug}
                          onChange={() =>
                            setSelectedCategory(
                              selectedCategory === cat.slug ? null : cat.slug
                            )
                          }
                          className="w-4 h-4"
                        />
                        <span className="text-text-secondary text-sm">{cat.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Brand Filter */}
                <div>
                  <h4 className="font-semibold text-primary mb-3 text-sm">Brand</h4>
                  <div className="space-y-2">
                    {brands.slice(0, 5).map((brand) => (
                      <label key={brand} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedBrand === brand}
                          onChange={() =>
                            setSelectedBrand(selectedBrand === brand ? null : brand)
                          }
                          className="w-4 h-4"
                        />
                        <span className="text-text-secondary text-sm">{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Products Grid */}
            {paginatedProducts.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center justify-center gap-2 mb-12"
                  >
                    {[...Array(totalPages)].map((_, i) => (
                      <button
                        key={i + 1}
                        onClick={() => {
                          setCurrentPage(i + 1);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className={`w-10 h-10 rounded-lg font-semibold transition-colors ${
                          currentPage === i + 1
                            ? "bg-accent-primary text-background"
                            : "bg-secondary border border-border text-text-secondary hover:bg-tertiary"
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </motion.div>
                )}
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="text-center py-12"
              >
                <p className="text-text-secondary mb-4">No products found</p>
                <button
                  onClick={handleClearFilters}
                  className="px-6 py-2 bg-accent-primary text-background rounded-lg font-semibold hover:bg-accent-secondary transition-colors"
                >
                  Clear Filters
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
