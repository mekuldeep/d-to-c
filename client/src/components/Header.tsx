import { Link } from "wouter";
import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Search, ShoppingCart, Heart, User, Menu, X, Crown } from "lucide-react";
import { useCartStore, useWishlistStore, useAuthStore } from "@/lib/store";
import { categories } from "@/lib/data/categories";
import { products } from "@/lib/data/products";
import { formatPrice } from "@/lib/utils/format";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  const { scrollY } = useScroll();
  const cartItems = useCartStore((state) => state.items);
  const wishlistItems = useWishlistStore((state) => state.items);
  const { isLoggedIn } = useAuthStore();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlistItems.length;

  const searchResults = searchQuery
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-background/80 backdrop-blur-md border-b border-border"
            : "bg-background/40 backdrop-blur-sm"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="container max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Crown size={24} className="text-accent-primary" />
              <span className="font-display text-xl font-bold text-primary">
                LuxeMarket
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {categories.map((cat) => (
              <motion.a
                key={cat.id}
                href={`/category/${cat.slug}`}
                whileHover={{ color: "#C8A96E" }}
                className="text-text-secondary hover:text-accent-primary transition-colors text-sm font-medium"
              >
                {cat.name}
              </motion.a>
            ))}
            <motion.a
              href="/products"
              whileHover={{ color: "#C8A96E" }}
              className="text-vibrant-coral hover:text-vibrant-coral text-sm font-medium animate-pulse"
            >
              Sale
            </motion.a>
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            {/* Search */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 hover:bg-secondary rounded-lg transition-colors"
            >
              <Search size={20} className="text-text-secondary" />
            </motion.button>

            {/* Wishlist */}
            <motion.a
              href="/wishlist"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2 hover:bg-secondary rounded-lg transition-colors"
            >
              <Heart size={20} className="text-text-secondary" />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 bg-accent-primary text-background text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </motion.a>

            {/* Cart */}
            <motion.a
              href="/cart"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2 hover:bg-secondary rounded-lg transition-colors"
            >
              <ShoppingCart size={20} className="text-text-secondary" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-accent-primary text-background text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </motion.a>

            {/* Account */}
            <div className="relative hidden md:block">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsAccountOpen(!isAccountOpen)}
                className="p-2 hover:bg-secondary rounded-lg transition-colors"
              >
                <User size={20} className="text-text-secondary" />
              </motion.button>

              {isAccountOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 w-48 bg-secondary border border-border rounded-lg shadow-lg overflow-hidden"
                >
                  {isLoggedIn ? (
                    <>
                      <a
                        href="/profile"
                        className="block px-4 py-2 text-text-primary hover:bg-tertiary transition-colors"
                      >
                        My Profile
                      </a>
                      <a
                        href="/orders"
                        className="block px-4 py-2 text-text-primary hover:bg-tertiary transition-colors"
                      >
                        Orders
                      </a>
                      <a
                        href="/wishlist"
                        className="block px-4 py-2 text-text-primary hover:bg-tertiary transition-colors"
                      >
                        Wishlist
                      </a>
                      <button className="w-full text-left px-4 py-2 text-text-primary hover:bg-tertiary transition-colors border-t border-border">
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <a
                        href="/auth/login"
                        className="block px-4 py-2 text-text-primary hover:bg-tertiary transition-colors"
                      >
                        Login
                      </a>
                      <a
                        href="/auth/signup"
                        className="block px-4 py-2 text-accent-primary hover:bg-tertiary transition-colors border-t border-border font-semibold"
                      >
                        Sign Up
                      </a>
                    </>
                  )}
                </motion.div>
              )}
            </div>

            {/* Mobile Menu */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? (
                <X size={20} className="text-text-secondary" />
              ) : (
                <Menu size={20} className="text-text-secondary" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Search Bar */}
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-border bg-secondary/50 backdrop-blur-sm"
          >
            <div className="container max-w-7xl mx-auto px-4 py-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-tertiary border border-border rounded-lg px-4 py-2 text-primary placeholder-text-tertiary focus:outline-none focus:border-accent-primary"
                  autoFocus
                />

                {/* Search Results */}
                {searchQuery && searchResults.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-secondary border border-border rounded-lg shadow-lg max-h-96 overflow-y-auto z-50"
                  >
                    {searchResults.slice(0, 5).map((product) => (
                      <a
                        key={product.id}
                        href={`/products/${product.slug}`}
                        className="flex items-center gap-3 p-3 hover:bg-tertiary transition-colors border-b border-border last:border-b-0"
                      >
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-primary text-sm font-semibold truncate">
                            {product.name}
                          </p>
                          <p className="text-accent-primary font-mono text-xs">
                            {formatPrice(product.price)}
                          </p>
                        </div>
                      </a>
                    ))}
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </motion.header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, x: -300 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -300 }}
          className="fixed inset-0 z-30 mt-16 bg-background/95 backdrop-blur-sm"
        >
          <nav className="flex flex-col gap-4 p-4">
            {categories.map((cat) => (
              <a
                key={cat.id}
                href={`/category/${cat.slug}`}
                className="text-text-secondary hover:text-accent-primary transition-colors font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {cat.name}
              </a>
            ))}
            <a
              href="/products"
              className="text-vibrant-coral font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Sale
            </a>
          </nav>
        </motion.div>
      )}

      {/* Spacer */}
      <div className="h-16" />
    </>
  );
}
