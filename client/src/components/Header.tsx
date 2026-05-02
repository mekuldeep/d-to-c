import { Link } from "wouter";
import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Search, ShoppingCart, Heart, User, Menu, X, Shirt } from "lucide-react";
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
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.brand.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5)
    : [];

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E8E8E8]"
            : "bg-white border-b border-[#E8E8E8]"
        }`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        {/* Top announcement bar */}
        <div className="bg-[#1A1A1A] text-white text-center text-xs py-2 font-medium tracking-wide">
          Free shipping on orders above ₹999 &nbsp;|&nbsp; Easy 30-day returns &nbsp;|&nbsp; 100% Authentic
        </div>

        <div className="container max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="w-8 h-8 bg-[#B5451B] rounded-lg flex items-center justify-center">
                <Shirt size={18} className="text-white" />
              </div>
              <div>
                <span className="font-display text-xl font-bold text-[#1A1A1A] tracking-tight">
                  LuxeMarket
                </span>
              </div>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {categories.map((cat) => (
              <motion.a
                key={cat.id}
                href={`/category/${cat.slug}`}
                whileHover={{ y: -1 }}
                className="text-[#444] hover:text-[#B5451B] transition-colors text-sm font-medium relative group"
              >
                {cat.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#B5451B] group-hover:w-full transition-all duration-200" />
              </motion.a>
            ))}
            <motion.a
              href="/products?sale=true"
              whileHover={{ y: -1 }}
              className="text-[#B5451B] text-sm font-semibold"
            >
              Sale
            </motion.a>
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-1">
            {/* Search */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2.5 hover:bg-[#F5F5F5] rounded-lg transition-colors"
            >
              <Search size={20} className="text-[#444]" />
            </motion.button>

            {/* Wishlist */}
            <motion.a
              href="/wishlist"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2.5 hover:bg-[#F5F5F5] rounded-lg transition-colors"
            >
              <Heart size={20} className="text-[#444]" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 bg-[#B5451B] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </motion.a>

            {/* Cart */}
            <motion.a
              href="/cart"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2.5 hover:bg-[#F5F5F5] rounded-lg transition-colors"
            >
              <ShoppingCart size={20} className="text-[#444]" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-[#B5451B] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </motion.a>

            {/* Account */}
            <div className="relative hidden md:block">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsAccountOpen(!isAccountOpen)}
                className="p-2.5 hover:bg-[#F5F5F5] rounded-lg transition-colors"
              >
                <User size={20} className="text-[#444]" />
              </motion.button>

              {isAccountOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="absolute right-0 mt-2 w-48 bg-white border border-[#E8E8E8] rounded-xl shadow-lg overflow-hidden"
                >
                  {isLoggedIn ? (
                    <>
                      <a href="/profile" className="block px-4 py-3 text-[#333] hover:bg-[#FDF0EB] hover:text-[#B5451B] transition-colors text-sm">My Profile</a>
                      <a href="/orders" className="block px-4 py-3 text-[#333] hover:bg-[#FDF0EB] hover:text-[#B5451B] transition-colors text-sm">Orders</a>
                      <a href="/wishlist" className="block px-4 py-3 text-[#333] hover:bg-[#FDF0EB] hover:text-[#B5451B] transition-colors text-sm border-t border-[#F0F0F0]">Wishlist</a>
                      <button className="w-full text-left px-4 py-3 text-[#333] hover:bg-[#FDF0EB] transition-colors text-sm border-t border-[#F0F0F0]">Logout</button>
                    </>
                  ) : (
                    <>
                      <a href="/auth/login" className="block px-4 py-3 text-[#333] hover:bg-[#FDF0EB] hover:text-[#B5451B] transition-colors text-sm font-medium">Sign In</a>
                      <a href="/auth/signup" className="block px-4 py-3 text-[#B5451B] hover:bg-[#FDF0EB] transition-colors text-sm font-semibold border-t border-[#F0F0F0]">Create Account</a>
                    </>
                  )}
                </motion.div>
              )}
            </div>

            {/* Mobile Menu */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2.5 hover:bg-[#F5F5F5] rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? (
                <X size={20} className="text-[#444]" />
              ) : (
                <Menu size={20} className="text-[#444]" />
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
            className="border-t border-[#E8E8E8] bg-white"
          >
            <div className="container max-w-7xl mx-auto px-4 py-3">
              <div className="relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999]" />
                <input
                  type="text"
                  placeholder="Search for products, brands..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-[#F5F5F5] border border-[#E8E8E8] rounded-xl text-[#1A1A1A] placeholder-[#999] focus:outline-none focus:border-[#B5451B] focus:bg-white transition-all text-sm"
                  autoFocus
                />
                {searchResults.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-white border border-[#E8E8E8] rounded-xl shadow-xl max-h-80 overflow-y-auto z-50"
                  >
                    {searchResults.map((product) => (
                      <a
                        key={product.id}
                        href={`/products/${product.slug}`}
                        onClick={() => { setIsSearchOpen(false); setSearchQuery(""); }}
                        className="flex items-center gap-3 p-3 hover:bg-[#FDF0EB] transition-colors border-b border-[#F5F5F5] last:border-b-0"
                      >
                        <img src={product.images[0]} alt={product.name} className="w-12 h-12 object-cover rounded-lg" />
                        <div className="flex-1 min-w-0">
                          <p className="text-[#1A1A1A] text-sm font-semibold truncate">{product.name}</p>
                          <p className="text-[#B5451B] text-xs font-medium">{formatPrice(product.price)}</p>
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
          className="fixed inset-0 z-30 mt-[100px] bg-white border-t border-[#E8E8E8]"
        >
          <nav className="flex flex-col p-4 gap-1">
            {categories.map((cat) => (
              <a
                key={cat.id}
                href={`/category/${cat.slug}`}
                className="py-3 px-4 text-[#333] hover:text-[#B5451B] hover:bg-[#FDF0EB] rounded-lg transition-colors font-medium border-b border-[#F5F5F5]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {cat.name}
              </a>
            ))}
            <a href="/products" className="py-3 px-4 text-[#B5451B] font-semibold hover:bg-[#FDF0EB] rounded-lg transition-colors mt-2" onClick={() => setIsMobileMenuOpen(false)}>
              Sale 🔥
            </a>
            <div className="mt-4 flex flex-col gap-2">
              <a href="/auth/login" className="py-2.5 px-4 bg-[#B5451B] text-white rounded-lg font-medium text-center">Sign In</a>
              <a href="/auth/signup" className="py-2.5 px-4 border border-[#B5451B] text-[#B5451B] rounded-lg font-medium text-center">Create Account</a>
            </div>
          </nav>
        </motion.div>
      )}

      {/* Spacer for top bar + header */}
      <div className="h-[100px]" />
    </>
  );
}
