import { Heart, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useWishlistStore, useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils/format";
import type { Product } from "@/lib/data/products";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { addItem: addToWishlist, isInWishlist, removeItem: removeFromWishlist } = useWishlistStore();
  const { addItem: addToCart } = useCartStore();
  const inWishlist = isInWishlist(product.id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist({
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        brand: product.brand,
      });
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.images[0],
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group relative"
    >
      <div
        className="bg-secondary rounded-lg overflow-hidden border border-border hover:border-accent-primary transition-all duration-300 hover:shadow-lg hover:shadow-accent-primary/20"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="relative w-full aspect-[3/4] overflow-hidden bg-tertiary">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Discount Badge */}
          {product.discount > 0 && (
            <div className="absolute top-3 left-3 bg-vibrant-coral text-white px-2 py-1 rounded-full text-xs font-mono font-bold">
              -{product.discount}%
            </div>
          )}

          {/* New Badge */}
          {product.isNew && (
            <div className="absolute top-3 right-12 bg-vibrant-teal text-background px-2 py-1 rounded-full text-xs font-bold">
              NEW
            </div>
          )}

          {/* Quick View Overlay */}
          {isHovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onQuickView?.(product)}
                className="bg-accent-primary text-background px-6 py-2 rounded-lg font-semibold hover:bg-accent-secondary transition-colors"
              >
                Quick View
              </motion.button>
            </motion.div>
          )}

          {/* Wishlist Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleWishlistToggle}
            className="absolute top-3 right-3 bg-secondary/80 backdrop-blur-sm border border-border rounded-full p-2 hover:bg-accent-primary hover:text-background transition-colors duration-200 z-10"
          >
            <Heart
              size={18}
              className={inWishlist ? "fill-current" : ""}
            />
          </motion.button>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Brand */}
          <p className="text-accent-muted text-xs font-mono uppercase tracking-wider mb-1">
            {product.brand}
          </p>

          {/* Product Name */}
          <h3 className="text-primary font-display text-base font-semibold mb-2 line-clamp-2">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={`text-xs ${
                    i < Math.floor(product.rating)
                      ? "text-accent-primary"
                      : "text-text-tertiary"
                  }`}
                >
                  ★
                </span>
              ))}
            </div>
            <span className="text-text-tertiary text-xs ml-1">
              ({product.reviewCount})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-primary font-mono font-bold text-lg">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-text-tertiary font-mono text-sm line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAddToCart}
            className="w-full bg-accent-primary text-background py-2.5 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-accent-secondary transition-colors duration-200"
          >
            <ShoppingCart size={16} />
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
