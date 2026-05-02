import { motion } from "framer-motion";
import { Heart, ArrowRight, ShoppingCart, Trash2 } from "lucide-react";
import { useWishlistStore, useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils/format";

export default function Wishlist() {
  const { items, removeItem } = useWishlistStore();
  const { addItem: addToCart } = useCartStore();

  const handleAddToCart = (item: any) => {
    addToCart({ productId: item.productId, name: item.name, price: item.price, quantity: 1, image: item.image });
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] bg-[#FAFAFA] flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-sm">
          <div className="w-24 h-24 bg-[#FDF0EB] rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart size={40} className="text-[#B5451B]" />
          </div>
          <h1 className="font-display text-3xl font-bold text-[#1A1A1A] mb-2">Your wishlist is empty</h1>
          <p className="text-[#666] mb-8">Save items you love and come back to them anytime!</p>
          <motion.a
            href="/products"
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#B5451B] text-white rounded-xl font-semibold hover:bg-[#D4622E] transition-colors shadow-md"
          >
            Explore Products <ArrowRight size={17} />
          </motion.a>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-8 pb-20">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <p className="text-[#999] text-sm mb-1"><a href="/" className="hover:text-[#B5451B]">Home</a> / Wishlist</p>
          <h1 className="font-display text-4xl font-bold text-[#1A1A1A]">My Wishlist</h1>
          <p className="text-[#666] mt-1">{items.length} saved item{items.length !== 1 ? "s" : ""}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.productId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="bg-white border border-[#EFEFEF] rounded-2xl overflow-hidden group hover:shadow-md transition-shadow"
            >
              <div className="relative w-full aspect-[3/4] bg-[#F5F5F5] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button
                  onClick={() => removeItem(item.productId)}
                  className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full shadow flex items-center justify-center hover:bg-red-50 transition-colors"
                >
                  <Trash2 size={14} className="text-[#CCC] hover:text-red-500" />
                </button>
              </div>

              <div className="p-4">
                <p className="text-[#B5451B] text-[11px] font-semibold uppercase tracking-wider mb-1">{item.brand}</p>
                <h3 className="text-[#1A1A1A] text-sm font-medium mb-3 line-clamp-2">{item.name}</h3>
                <p className="font-bold text-[#1A1A1A] text-base mb-4">{formatPrice(item.price)}</p>
                <motion.button
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={() => handleAddToCart(item)}
                  className="w-full bg-[#1A1A1A] text-white py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-1.5 hover:bg-[#B5451B] transition-colors"
                >
                  <ShoppingCart size={14} /> Add to Cart
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
