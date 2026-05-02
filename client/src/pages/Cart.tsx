import { motion } from "framer-motion";
import { Trash2, ArrowRight, ShoppingCart } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils/format";

export default function Cart() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCartStore();
  const total = getTotalPrice();
  const shipping = total > 999 ? 0 : 99;
  const tax = Math.round(total * 0.1);
  const grandTotal = total + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center pt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-center"
        >
          <ShoppingCart size={64} className="mx-auto text-text-tertiary mb-4 opacity-50" />
          <h1 className="font-display text-3xl font-bold text-primary mb-2">
            Your cart is empty
          </h1>
          <p className="text-text-secondary mb-8">
            Add some premium products to get started!
          </p>
          <motion.a
            href="/products"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-3 bg-accent-primary text-background rounded-lg font-semibold hover:bg-accent-secondary transition-colors"
          >
            Continue Shopping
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
          Shopping Cart
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {items.map((item, i) => (
                <motion.div
                  key={item.productId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="bg-secondary border border-border rounded-lg p-6 flex gap-6"
                >
                  {/* Image */}
                  <div className="w-24 h-24 rounded-lg overflow-hidden bg-tertiary flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-semibold text-primary mb-1">
                      {item.name}
                    </h3>
                    {item.size && (
                      <p className="text-text-tertiary text-sm">Size: {item.size}</p>
                    )}
                    {item.color && (
                      <p className="text-text-tertiary text-sm">Color: {item.color}</p>
                    )}
                    <p className="font-mono font-bold text-accent-primary mt-2">
                      {formatPrice(item.price)}
                    </p>
                  </div>

                  {/* Quantity & Price */}
                  <div className="flex flex-col items-end gap-4">
                    <div className="flex items-center border border-border rounded-lg">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            Math.max(1, item.quantity - 1)
                          )
                        }
                        className="px-3 py-1 text-text-secondary hover:text-accent-primary transition-colors"
                      >
                        −
                      </button>
                      <span className="px-4 py-1 font-semibold text-primary border-l border-r border-border">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1)
                        }
                        className="px-3 py-1 text-text-secondary hover:text-accent-primary transition-colors"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="font-mono font-bold text-primary">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => removeItem(item.productId)}
                        className="mt-2 text-error hover:text-vibrant-coral transition-colors"
                      >
                        <Trash2 size={18} />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Continue Shopping */}
            <motion.a
              href="/products"
              whileHover={{ x: -5 }}
              className="inline-flex items-center gap-2 text-accent-primary font-semibold mt-8 hover:text-accent-secondary transition-colors"
            >
              ← Continue Shopping
            </motion.a>
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-secondary border border-border rounded-lg p-8 h-fit sticky top-24"
          >
            <h2 className="font-display text-xl font-bold text-primary mb-6">
              Order Summary
            </h2>

            <div className="space-y-4 mb-6 pb-6 border-b border-border">
              <div className="flex justify-between text-text-secondary">
                <span>Subtotal</span>
                <span className="font-mono">{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-text-secondary">
                <span>Shipping</span>
                <span className="font-mono">
                  {shipping === 0 ? (
                    <span className="text-success">FREE</span>
                  ) : (
                    formatPrice(shipping)
                  )}
                </span>
              </div>
              <div className="flex justify-between text-text-secondary">
                <span>Tax (10%)</span>
                <span className="font-mono">{formatPrice(tax)}</span>
              </div>
            </div>

            <div className="flex justify-between items-center mb-8">
              <span className="font-display font-bold text-primary text-lg">Total</span>
              <span className="font-mono font-bold text-accent-primary text-2xl">
                {formatPrice(grandTotal)}
              </span>
            </div>

            <motion.a
              href="/checkout"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-accent-primary text-background py-3 rounded-lg font-semibold text-center hover:bg-accent-secondary transition-colors block mb-3"
            >
              Proceed to Checkout
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => clearCart()}
              className="w-full border border-border text-text-secondary py-3 rounded-lg font-semibold hover:bg-tertiary transition-colors"
            >
              Clear Cart
            </motion.button>

            {/* Promo Code */}
            <div className="mt-8 pt-8 border-t border-border">
              <label className="block text-primary font-semibold mb-2 text-sm">
                Promo Code
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter code"
                  className="flex-1 px-3 py-2 bg-tertiary border border-border rounded-lg text-primary placeholder-text-tertiary focus:outline-none focus:border-accent-primary text-sm"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-tertiary border border-border rounded-lg text-text-secondary hover:bg-border transition-colors text-sm font-semibold"
                >
                  Apply
                </motion.button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="mt-8 pt-8 border-t border-border space-y-3 text-sm text-text-secondary">
              <div className="flex items-center gap-2">
                <span className="text-lg">🔒</span>
                <span>Secure checkout</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">📦</span>
                <span>Free shipping on orders above ₹999</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">↩️</span>
                <span>Easy 30-day returns</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
