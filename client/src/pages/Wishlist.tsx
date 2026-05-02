import { motion } from "framer-motion";
import { Heart, ArrowRight } from "lucide-react";
import { useWishlistStore, useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils/format";

export default function Wishlist() {
  const { items, removeItem } = useWishlistStore();
  const { addItem: addToCart } = useCartStore();

  const handleAddToCart = (item: any) => {
    addToCart({
      productId: item.productId,
      name: item.name,
      price: item.price,
      quantity: 1,
      image: item.image,
    });
    alert("Added to cart!");
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center pt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-center"
        >
          <Heart size={64} className="mx-auto text-text-tertiary mb-4 opacity-50" />
          <h1 className="font-display text-3xl font-bold text-primary mb-2">
            Your wishlist is empty
          </h1>
          <p className="text-text-secondary mb-8">
            Add your favorite products to your wishlist!
          </p>
          <motion.a
            href="/products"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-3 bg-accent-primary text-background rounded-lg font-semibold hover:bg-accent-secondary transition-colors"
          >
            Explore Products
            <ArrowRight size={18} />
          </motion.a>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-8 pb-20">
      <div className="container max-w-7xl mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="font-display text-4xl font-bold text-primary mb-12"
        >
          My Wishlist
        </motion.h1>

        <p className="text-text-secondary mb-8">
          You have {items.length} item{items.length !== 1 ? "s" : ""} in your wishlist
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.productId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="bg-secondary border border-border rounded-lg overflow-hidden hover:border-accent-primary transition-colors group"
            >
              {/* Image */}
              <div className="relative w-full aspect-[3/4] bg-tertiary overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {/* Remove Button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => removeItem(item.productId)}
                  className="absolute top-3 right-3 bg-secondary/80 backdrop-blur-sm border border-border rounded-full p-2 hover:bg-error hover:text-white transition-colors"
                >
                  <Heart size={18} className="fill-current" />
                </motion.button>
              </div>

              {/* Details */}
              <div className="p-4">
                <p className="text-accent-muted text-xs font-mono uppercase tracking-wider mb-1">
                  {item.brand}
                </p>
                <h3 className="font-display font-semibold text-primary mb-3 line-clamp-2">
                  {item.name}
                </h3>
                <p className="font-mono font-bold text-accent-primary mb-4">
                  {formatPrice(item.price)}
                </p>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleAddToCart(item)}
                  className="w-full bg-accent-primary text-background py-2.5 rounded-lg font-semibold hover:bg-accent-secondary transition-colors"
                >
                  Add to Cart
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
