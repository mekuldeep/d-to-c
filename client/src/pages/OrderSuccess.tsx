import { motion } from "framer-motion";
import { CheckCircle, MapPin, CreditCard, ArrowRight, Package } from "lucide-react";
import { formatPrice } from "@/lib/utils/format";

export default function OrderSuccess() {
  const orderNumber = "ORD-" + Date.now().toString().slice(-8);
  const items = [
    {
      name: "Noir Silk Kurta Set",
      quantity: 1,
      price: 4299,
      image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=200&q=80",
    },
    {
      name: "Minimalist Watch - Gold",
      quantity: 1,
      price: 6999,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=80",
    },
  ];
  const address = { name: "Priya Mehta", line1: "B-204, Emerald Heights, Bandra West", city: "Mumbai, Maharashtra 400050", phone: "+91 98765 43210" };
  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const tax = Math.round(total * 0.1);
  const grandTotal = total + tax;

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-8 pb-20">
      <div className="container max-w-4xl mx-auto px-4">
        {/* Success header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
            className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-5"
          >
            <CheckCircle size={52} className="text-green-500" />
          </motion.div>
          <h1 className="font-display text-4xl font-bold text-[#1A1A1A] mb-2">Order Confirmed! 🎉</h1>
          <p className="text-[#666] text-lg">Thank you for shopping with LuxeMarket.</p>
        </motion.div>

        {/* Order number banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#FDF0EB] border border-[#F0C4AE] rounded-2xl p-5 mb-8 text-center"
        >
          <p className="text-[#888] text-sm mb-1">Your Order Number</p>
          <p className="font-bold text-[#B5451B] text-2xl">{orderNumber}</p>
          <p className="text-[#888] text-sm mt-2">Confirmation sent to priya.mehta@gmail.com</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Items + Address */}
          <div className="lg:col-span-2 space-y-5">
            {/* Items */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="bg-white border border-[#EFEFEF] rounded-2xl p-6"
            >
              <h2 className="font-semibold text-[#1A1A1A] mb-4 flex items-center gap-2">
                <Package size={17} className="text-[#B5451B]" /> Order Items
              </h2>
              <div className="space-y-4">
                {items.map((item, i) => (
                  <div key={i} className="flex gap-4 pb-4 border-b border-[#F5F5F5] last:border-0 last:pb-0">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#F5F5F5] shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-[#1A1A1A] text-sm">{item.name}</p>
                      <p className="text-[#888] text-xs mt-0.5">Qty: {item.quantity}</p>
                      <p className="text-[#B5451B] font-bold mt-1">{formatPrice(item.price)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Address */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white border border-[#EFEFEF] rounded-2xl p-6"
            >
              <h2 className="font-semibold text-[#1A1A1A] mb-4 flex items-center gap-2">
                <MapPin size={17} className="text-[#B5451B]" /> Delivery Address
              </h2>
              <p className="font-semibold text-[#1A1A1A] text-sm">{address.name}</p>
              <p className="text-[#666] text-sm mt-1">{address.line1}</p>
              <p className="text-[#666] text-sm">{address.city}</p>
              <p className="text-[#888] text-sm mt-1">{address.phone}</p>
            </motion.div>
          </div>

          {/* Right: Summary + next steps */}
          <div className="space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="bg-white border border-[#EFEFEF] rounded-2xl p-6"
            >
              <h2 className="font-semibold text-[#1A1A1A] mb-4 flex items-center gap-2">
                <CreditCard size={17} className="text-[#B5451B]" /> Order Summary
              </h2>
              <div className="space-y-2.5 pb-4 border-b border-[#F5F5F5] text-sm">
                <div className="flex justify-between text-[#666]">
                  <span>Subtotal</span><span className="text-[#1A1A1A] font-medium">{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-[#666]">
                  <span>Shipping</span><span className="text-green-600 font-semibold">FREE</span>
                </div>
                <div className="flex justify-between text-[#666]">
                  <span>GST (10%)</span><span className="text-[#1A1A1A] font-medium">{formatPrice(tax)}</span>
                </div>
              </div>
              <div className="flex justify-between items-center mt-4">
                <span className="font-bold text-[#1A1A1A]">Total Paid</span>
                <span className="font-bold text-[#B5451B] text-xl">{formatPrice(grandTotal)}</span>
              </div>
              <div className="mt-4 pt-4 border-t border-[#F5F5F5]">
                <p className="text-[#888] text-xs">Payment via UPI — Successful ✓</p>
              </div>
            </motion.div>

            {/* What's next */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-[#FDF0EB] border border-[#F0C4AE] rounded-2xl p-5"
            >
              <h3 className="font-semibold text-[#B5451B] mb-3 text-sm">What happens next?</h3>
              <ul className="space-y-2 text-sm text-[#666]">
                {[
                  "Confirmation email sent to your inbox",
                  "We'll notify you when order ships",
                  "Estimated delivery: 3–5 business days",
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#B5451B] font-bold mt-0.5">✓</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.a
              href="/orders"
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="w-full bg-[#B5451B] text-white py-3.5 rounded-xl font-semibold hover:bg-[#D4622E] transition-colors flex items-center justify-center gap-2 shadow-md"
            >
              Track Order <ArrowRight size={16} />
            </motion.a>
            <a href="/" className="block text-center text-sm text-[#888] hover:text-[#B5451B] transition-colors">
              Continue Shopping →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
