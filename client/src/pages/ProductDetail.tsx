import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, ShoppingCart, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useCartStore, useWishlistStore } from "@/lib/store";
import { products, getProductBySlug } from "@/lib/data/products";
import { ProductCard } from "@/components/ProductCard";
import { formatPrice } from "@/lib/utils/format";

export default function ProductDetail({ params }: any) {
  const slug = params.slug;
  const product = getProductBySlug(slug);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "ingredients" | "shipping">(
    "description"
  );

  const { addItem: addToCart } = useCartStore();
  const { addItem: addToWishlist, isInWishlist, removeItem: removeFromWishlist } =
    useWishlistStore();

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-text-secondary">Product not found</p>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
      size: selectedSize || undefined,
      color: selectedColor || undefined,
      image: product.images[0],
    });
    alert("Added to cart!");
  };

  const handleWishlistToggle = () => {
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

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-background pt-8">
      <div className="container max-w-7xl mx-auto px-4">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-2 text-text-secondary text-sm mb-8"
        >
          <a href="/products" className="hover:text-accent-primary transition-colors">
            Products
          </a>
          <span>/</span>
          <a
            href={`/category/${product.category}`}
            className="hover:text-accent-primary transition-colors capitalize"
          >
            {product.category}
          </a>
          <span>/</span>
          <span className="text-accent-primary">{product.name}</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-secondary border border-border rounded-lg overflow-hidden mb-4">
              <div className="aspect-[3/4] bg-tertiary relative">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />

                {/* Discount Badge */}
                {product.discount > 0 && (
                  <div className="absolute top-4 left-4 bg-vibrant-coral text-white px-3 py-1 rounded-full font-mono font-bold">
                    -{product.discount}%
                  </div>
                )}

                {/* Navigation Arrows */}
                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setSelectedImage(
                          (prev) => (prev - 1 + product.images.length) % product.images.length
                        )
                      }
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm p-2 rounded-full hover:bg-accent-primary hover:text-background transition-colors"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      onClick={() =>
                        setSelectedImage((prev) => (prev + 1) % product.images.length)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm p-2 rounded-full hover:bg-accent-primary hover:text-background transition-colors"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-2 p-4">
                  {product.images.map((img, i) => (
                    <motion.button
                      key={i}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedImage(i)}
                      className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                        selectedImage === i
                          ? "border-accent-primary"
                          : "border-border hover:border-accent-primary"
                      }`}
                    >
                      <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                    </motion.button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Brand & Title */}
            <p className="text-accent-muted text-xs font-mono uppercase tracking-wider mb-2">
              {product.brand}
            </p>
            <h1 className="font-display text-4xl font-bold text-primary mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={
                      i < Math.floor(product.rating)
                        ? "fill-accent-primary text-accent-primary"
                        : "text-text-tertiary"
                    }
                  />
                ))}
              </div>
              <span className="text-text-secondary text-sm">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="font-mono font-bold text-3xl text-accent-primary">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-text-tertiary font-mono line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
              <span className="text-vibrant-coral font-semibold text-sm">
                Save {product.discount}%
              </span>
            </div>

            {/* Stock Status */}
            <div className="mb-6">
              {product.stock > 0 ? (
                <p className="text-success font-semibold text-sm">
                  ✓ In Stock ({product.stock} available)
                </p>
              ) : (
                <p className="text-error font-semibold text-sm">Out of Stock</p>
              )}
            </div>

            {/* Size Selector */}
            {product.variants.sizes && product.variants.sizes.length > 0 && (
              <div className="mb-6">
                <label className="block text-primary font-semibold mb-3 text-sm">
                  Size
                </label>
                <div className="flex gap-2 flex-wrap">
                  {product.variants.sizes.map((size) => (
                    <motion.button
                      key={size}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-lg border-2 font-semibold transition-colors ${
                        selectedSize === size
                          ? "bg-accent-primary text-background border-accent-primary"
                          : "border-border text-text-secondary hover:border-accent-primary"
                      }`}
                    >
                      {size}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Color Selector */}
            {product.variants.colors && product.variants.colors.length > 0 && (
              <div className="mb-6">
                <label className="block text-primary font-semibold mb-3 text-sm">
                  Color
                </label>
                <div className="flex gap-3">
                  {product.variants.colors.map((color) => (
                    <motion.button
                      key={color.name}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-10 h-10 rounded-full border-2 transition-colors ${
                        selectedColor === color.name
                          ? "border-accent-primary scale-110"
                          : "border-border hover:border-accent-primary"
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div className="flex gap-4 mb-8">
              <div className="flex items-center border border-border rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 text-text-secondary hover:text-accent-primary transition-colors"
                >
                  −
                </button>
                <span className="px-6 py-2 font-semibold text-primary border-l border-r border-border">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 text-text-secondary hover:text-accent-primary transition-colors"
                >
                  +
                </button>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 bg-accent-primary text-background py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-accent-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart size={20} />
                Add to Cart
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleWishlistToggle}
                className="px-6 py-3 border border-border rounded-lg hover:border-accent-primary hover:bg-accent-primary hover:text-background transition-colors"
              >
                <Heart
                  size={20}
                  className={inWishlist ? "fill-current" : ""}
                />
              </motion.button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              {[
                { icon: "📦", label: "Free Shipping" },
                { icon: "↩️", label: "Easy Returns" },
                { icon: "🔒", label: "Secure Payment" },
              ].map((badge, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl mb-1">{badge.icon}</div>
                  <p className="text-text-secondary text-xs">{badge.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="mb-20">
          <div className="flex gap-8 border-b border-border mb-8">
            {(["description", "ingredients", "shipping"] as const).map((tab) => (
              <motion.button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 font-semibold capitalize transition-colors relative ${
                  activeTab === tab ? "text-accent-primary" : "text-text-secondary"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="underline"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-accent-primary"
                  />
                )}
              </motion.button>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-secondary border border-border rounded-lg p-8"
          >
            {activeTab === "description" && (
              <div>
                <h3 className="font-display text-xl font-bold text-primary mb-4">
                  Product Description
                </h3>
                <p className="text-text-secondary leading-relaxed mb-6">
                  {product.description}
                </p>
                <h4 className="font-semibold text-primary mb-3">Specifications:</h4>
                <dl className="space-y-2">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex gap-4">
                      <dt className="font-semibold text-text-secondary capitalize w-32">
                        {key}:
                      </dt>
                      <dd className="text-text-secondary">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {activeTab === "ingredients" && (
              <div>
                <h3 className="font-display text-xl font-bold text-primary mb-4">
                  Ingredients & Materials
                </h3>
                <p className="text-text-secondary">
                  {product.specifications.material || "Premium quality materials used."}
                </p>
              </div>
            )}

            {activeTab === "shipping" && (
              <div>
                <h3 className="font-display text-xl font-bold text-primary mb-4">
                  Shipping & Returns
                </h3>
                <ul className="text-text-secondary space-y-2">
                  <li>• Free shipping on orders above ₹999</li>
                  <li>• Easy 30-day returns policy</li>
                  <li>• Estimated delivery: 3-5 business days</li>
                  <li>• All items are securely packaged</li>
                </ul>
              </div>
            )}
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-20"
          >
            <h2 className="font-display text-3xl font-bold text-primary mb-8">
              Related Products
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
