import { motion } from "framer-motion";
import { Trash2, ArrowRight, ShoppingCart, Tag, Shield, Package, RotateCcw } from "lucide-react";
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
      <div className="min-h-[70vh] bg-[#FAFAFA] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-sm"
        >
          <div className="w-24 h-24 bg-[#FDF0EB] rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart size={40} className="text-[#B5451B]" />
          </div>
          <h1 className="font-display text-3xl font-bold text-[#1A1A1A] mb-2">Your cart is empty</h1>
          <p className="text-[#666] mb-8">Looks like you haven't added anything yet. Start shopping!</p>
          <motion.a
            href="/products"
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#B5451B] text-white rounded-xl font-semibold hover:bg-[#D4622E] transition-colors shadow-md"
          >
            Continue Shopping <ArrowRight size={17} />
          </motion.a>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-8 pb-20">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <p className="text-[#999] text-sm mb-1"><a href="/" className="hover:text-[#B5451B]">Home</a> / Cart</p>
          <h1 className="font-display text-4xl font-bold text-[#1A1A1A]">Shopping Cart</h1>
          <p className="text-[#666] mt-1">{items.length} item{items.length !== 1 ? "s" : ""}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, i) => (
              <motion.div
                key={item.productId}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: i * 0.05 }}
                className="bg-white border border-[#EFEFEF] rounded-2xl p-5 flex gap-5 hover:shadow-sm transition-shadow"
              >
                <div className="w-24 h-28 rounded-xl overflow-hidden bg-[#F5F5F5] shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-[#1A1A1A] mb-1 line-clamp-2">{item.name}</h3>
                  {item.size && <p className="text-[#888] text-xs mb-0.5">Size: {item.size}</p>}
                  {item.color && <p className="text-[#888] text-xs mb-2">Color: {item.color}</p>}
                  <p className="text-[#B5451B] font-bold text-base">{formatPrice(item.price)}</p>
                </div>

                <div className="flex flex-col items-end justify-between shrink-0">
                  {/* Qty */}
                  <div className="flex items-center border border-[#E8E8E8] rounded-lg overflow-hidden">
                    <button
                      onClick={() => updateQuantity(item.productId, Math.max(1, item.quantity - 1))}
                      className="w-8 h-8 flex items-center justify-center text-[#555] hover:bg-[#F5F5F5] hover:text-[#B5451B] transition-colors text-lg"
                    >−</button>
                    <span className="w-8 text-center font-semibold text-[#1A1A1A] text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-[#555] hover:bg-[#F5F5F5] hover:text-[#B5451B] transition-colors text-lg"
                    >+</button>
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-[#1A1A1A] text-base">{formatPrice(item.price * item.quantity)}</p>
                    <button
                      onClick={() => removeItem(item.productId)}
                      className="mt-2 text-[#CCC] hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}

            <a href="/products" className="inline-flex items-center gap-1.5 text-[#B5451B] text-sm font-semibold hover:underline mt-2">
              ← Continue Shopping
            </a>
          </div>

          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            {/* Promo */}
            <div className="bg-white border border-[#EFEFEF] rounded-2xl p-5">
              <label className="block text-[#1A1A1A] font-semibold mb-3 text-sm flex items-center gap-1.5">
                <Tag size={15} className="text-[#B5451B]" /> Promo Code
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter code"
                  className="flex-1 px-3.5 py-2.5 bg-[#F5F5F5] border border-[#E8E8E8] rounded-xl text-[#1A1A1A] placeholder-[#BBB] focus:outline-none focus:border-[#B5451B] text-sm"
                />
                <button className="px-4 py-2.5 bg-[#1A1A1A] text-white rounded-xl text-sm font-semibold hover:bg-[#333] transition-colors">
                  Apply
                </button>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-white border border-[#EFEFEF] rounded-2xl p-6 sticky top-28">
              <h2 className="font-display text-xl font-bold text-[#1A1A1A] mb-6">Order Summary</h2>

              <div className="space-y-3 mb-5 pb-5 border-b border-[#F0F0F0]">
                <div className="flex justify-between text-[#555] text-sm">
                  <span>Subtotal ({items.length} items)</span>
                  <span className="font-medium text-[#1A1A1A]">{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-[#555] text-sm">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? "text-green-600 font-semibold" : "font-medium text-[#1A1A1A]"}>
                    {shipping === 0 ? "FREE" : formatPrice(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-[#555] text-sm">
                  <span>GST (10%)</span>
                  <span className="font-medium text-[#1A1A1A]">{formatPrice(tax)}</span>
                </div>
              </div>

              {shipping > 0 && (
                <div className="bg-[#FDF0EB] rounded-xl px-4 py-2.5 mb-5 text-sm text-[#B5451B]">
                  Add <strong>{formatPrice(999 - total)}</strong> more for free shipping!
                </div>
              )}

              <div className="flex justify-between items-center mb-6">
                <span className="font-bold text-[#1A1A1A] text-lg">Total</span>
                <span className="font-bold text-[#B5451B] text-2xl">{formatPrice(grandTotal)}</span>
              </div>

              <motion.a
                href="/checkout"
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="w-full bg-[#B5451B] text-white py-3.5 rounded-xl font-semibold text-center hover:bg-[#D4622E] transition-colors block mb-3 shadow-md"
              >
                Proceed to Checkout →
              </motion.a>
              <button
                onClick={() => clearCart()}
                className="w-full border border-[#E8E8E8] text-[#888] py-3 rounded-xl text-sm font-medium hover:border-[#CCC] hover:text-[#555] transition-colors"
              >
                Clear Cart
              </button>

              <div className="mt-6 pt-5 border-t border-[#F0F0F0] space-y-2.5">
                {[
                  { icon: Shield, text: "Secure 256-bit SSL checkout" },
                  { icon: Package, text: "Free shipping on orders above ₹999" },
                  { icon: RotateCcw, text: "Easy 30-day returns" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2.5 text-[#888] text-xs">
                    <Icon size={13} className="text-[#B5451B] shrink-0" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
