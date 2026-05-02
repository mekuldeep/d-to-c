import { Heart, ShoppingCart, Eye } from "lucide-react";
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
  const [imgError, setImgError] = useState(false);
  const { addItem: addToWishlist, isInWishlist, removeItem: removeFromWishlist } = useWishlistStore();
  const { addItem: addToCart } = useCartStore();
  const inWishlist = isInWishlist(product.id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist({ productId: product.id, name: product.name, price: product.price, image: product.images[0], brand: product.brand });
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ productId: product.id, name: product.name, price: product.price, quantity: 1, image: product.images[0] });
  };

  const discountPct = product.discount > 0 ? product.discount : 0;

  return (
    <a href={`/products/${product.slug}`} className="block group">
      <div
        className="bg-white rounded-xl overflow-hidden border border-[#EFEFEF] hover:border-[#D0D0D0] hover:shadow-lg transition-all duration-300"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image */}
        <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#F8F8F8]">
          <img
            src={imgError ? `https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&q=80` : product.images[0]}
            alt={product.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {discountPct > 0 && (
              <span className="bg-[#B5451B] text-white text-[11px] font-bold px-2 py-0.5 rounded-full">
                -{discountPct}%
              </span>
            )}
            {product.isNew && (
              <span className="bg-[#2D7D7A] text-white text-[11px] font-bold px-2 py-0.5 rounded-full">
                NEW
              </span>
            )}
            {product.isBestseller && !product.isNew && (
              <span className="bg-[#C4922A] text-white text-[11px] font-bold px-2 py-0.5 rounded-full">
                BESTSELLER
              </span>
            )}
          </div>

          {/* Wishlist button */}
          <button
            onClick={handleWishlistToggle}
            className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full shadow-sm flex items-center justify-center hover:scale-110 transition-all duration-200 z-10"
          >
            <Heart
              size={15}
              className={inWishlist ? "fill-[#B5451B] text-[#B5451B]" : "text-[#999] hover:text-[#B5451B]"}
            />
          </button>

          {/* Hover overlay */}
          {isHovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-x-0 bottom-0 p-3 flex gap-2"
            >
              <motion.button
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.05 }}
                onClick={handleAddToCart}
                className="flex-1 bg-[#1A1A1A] text-white py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-1.5 hover:bg-[#B5451B] transition-colors"
              >
                <ShoppingCart size={14} />
                Add to Cart
              </motion.button>
              {onQuickView && (
                <motion.button
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  onClick={(e) => { e.preventDefault(); onQuickView(product); }}
                  className="w-10 bg-white border border-[#E8E8E8] rounded-lg flex items-center justify-center hover:border-[#B5451B] hover:text-[#B5451B] transition-colors"
                >
                  <Eye size={15} />
                </motion.button>
              )}
            </motion.div>
          )}
        </div>

        {/* Content */}
        <div className="p-3.5">
          <p className="text-[#B5451B] text-[11px] font-semibold uppercase tracking-wider mb-1">{product.brand}</p>
          <h3 className="text-[#1A1A1A] text-sm font-medium mb-2 line-clamp-2 leading-snug">{product.name}</h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-2.5">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={`text-[11px] ${i < Math.floor(product.rating) ? "text-[#C4922A]" : "text-[#DDD]"}`}>★</span>
              ))}
            </div>
            <span className="text-[#999] text-[11px]">({product.reviewCount})</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2">
            <span className="text-[#1A1A1A] font-bold text-base">{formatPrice(product.price)}</span>
            {product.originalPrice > product.price && (
              <span className="text-[#AAA] text-sm line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
        </div>
      </div>
    </a>
  );
}
