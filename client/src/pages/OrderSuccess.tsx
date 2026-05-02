import { motion } from "framer-motion";
import { CheckCircle, MapPin, CreditCard, ArrowRight } from "lucide-react";
import { formatPrice } from "@/lib/utils/format";

export default function OrderSuccess() {
  const orderNumber = "ORD-1714654800000";
  const items = [
    {
      name: "Premium Silk Blouse",
      quantity: 1,
      price: 4999,
      image: "https://images.unsplash.com/photo-1595777712802-5b5c9f11b893?w=400&h=500&fit=crop",
    },
    {
      name: "Luxury Watch",
      quantity: 1,
      price: 12999,
      image: "https://images.unsplash.com/photo-1523170335684-f042f1b73de3?w=400&h=500&fit=crop",
    },
  ];
  const address = {
    name: "Priya Mehta",
    line1: "B-204, Emerald Heights",
    line2: "Bandra West",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400050",
    phone: "+91 98765 43210",
  };
  const paymentMethod = "UPI";
  const total = 17998;
  const shipping = 0;
  const tax = 1800;
  const grandTotal = total + shipping + tax;

  return (
    <div className="min-h-screen bg-background pt-8 pb-20">
      <div className="container max-w-4xl mx-auto px-4">
        {/* Success Header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <CheckCircle size={80} className="mx-auto text-success" />
          </motion.div>

          <h1 className="font-display text-4xl font-bold text-primary mb-4">
            Order Confirmed!
          </h1>
          <p className="text-text-secondary text-lg">
            Thank you for your purchase. Your order has been successfully placed.
          </p>
        </motion.div>

        {/* Order Number */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-secondary border border-border rounded-lg p-6 mb-8 text-center"
        >
          <p className="text-text-tertiary text-sm mb-2">Order Number</p>
          <p className="font-mono font-bold text-accent-primary text-2xl">
            {orderNumber}
          </p>
          <p className="text-text-secondary text-sm mt-2">
            Confirmation email has been sent to priya.mehta@gmail.com
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Items */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <h2 className="font-display text-2xl font-bold text-primary mb-6">
              Order Details
            </h2>

            {/* Items */}
            <div className="bg-secondary border border-border rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-primary mb-4">Items</h3>
              <div className="space-y-4">
                {items.map((item: any, i: number) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.2 + i * 0.1 }}
                    className="flex gap-4 pb-4 border-b border-border last:border-b-0 last:pb-0"
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-tertiary flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-primary">{item.name}</p>
                      <p className="text-text-secondary text-sm">
                        Qty: {item.quantity}
                      </p>
                      <p className="font-mono font-bold text-accent-primary mt-1">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Delivery Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-secondary border border-border rounded-lg p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <MapPin size={20} className="text-accent-primary" />
                <h3 className="font-semibold text-primary">Delivery Address</h3>
              </div>
              <div className="text-text-secondary space-y-1">
                <p className="font-semibold text-primary">{address.name}</p>
                <p>{address.line1}, {address.line2}</p>
                <p>
                  {address.city}, {address.state} {address.pincode}
                </p>
                <p className="font-mono text-sm mt-2">{address.phone}</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Summary */}
            <div className="bg-secondary border border-border rounded-lg p-6">
              <h3 className="font-semibold text-primary mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4 pb-4 border-b border-border">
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
              <div className="flex justify-between items-center">
                <span className="font-display font-bold text-primary">Total</span>
                <span className="font-mono font-bold text-accent-primary text-xl">
                  {formatPrice(grandTotal)}
                </span>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-secondary border border-border rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <CreditCard size={20} className="text-accent-primary" />
                <h3 className="font-semibold text-primary">Payment Method</h3>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-tertiary flex items-center justify-center">
                  <span className="text-xl">📱</span>
                </div>
                <div>
                  <p className="font-semibold text-primary">{paymentMethod}</p>
                  <p className="text-text-secondary text-sm">
                    Payment Successful
                  </p>
                </div>
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-accent-primary/10 border border-accent-primary/30 rounded-lg p-6">
              <h3 className="font-semibold text-primary mb-3">What's Next?</h3>
              <ul className="text-text-secondary text-sm space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-accent-primary mt-0.5">✓</span>
                  <span>Order confirmation email sent</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-primary mt-0.5">✓</span>
                  <span>We'll notify you when your order ships</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-primary mt-0.5">✓</span>
                  <span>Estimated delivery: 3-5 business days</span>
                </li>
              </ul>
            </div>

            {/* CTA Buttons */}
            <motion.a
              href="/orders"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-accent-primary text-background py-3 rounded-lg font-semibold hover:bg-accent-secondary transition-colors flex items-center justify-center gap-2"
            >
              Track Order
              <ArrowRight size={18} />
            </motion.a>

            <motion.a
              href="/"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full border border-border text-text-secondary py-3 rounded-lg font-semibold hover:bg-tertiary transition-colors"
            >
              Continue Shopping
            </motion.a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
