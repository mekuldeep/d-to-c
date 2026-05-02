import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, CheckCircle } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils/format";
import { dummyUser } from "@/lib/data/user";

export default function Checkout() {
  const [step, setStep] = useState<"address" | "payment" | "success">("address");
  const [selectedAddress, setSelectedAddress] = useState(dummyUser.addresses[0].id);
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "cod">("upi");
  const [orderNumber, setOrderNumber] = useState("");

  const { items, getTotalPrice, clearCart } = useCartStore();
  const total = getTotalPrice();
  const shipping = total > 999 ? 0 : 99;
  const tax = Math.round(total * 0.1);
  const grandTotal = total + shipping + tax;

  const handlePlaceOrder = () => {
    const orderId = `ORD-${Date.now()}`;
    setOrderNumber(orderId);
    setStep("success");
    setTimeout(() => {
      clearCart();
    }, 2000);
  };

  if (step === "success") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center pt-8 pb-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-md"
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

          <p className="text-text-secondary mb-6">
            Thank you for your purchase. Your order has been successfully placed.
          </p>

          <div className="bg-secondary border border-border rounded-lg p-6 mb-8">
            <p className="text-text-tertiary text-sm mb-2">Order Number</p>
            <p className="font-mono font-bold text-accent-primary text-lg">
              {orderNumber}
            </p>
          </div>

          <div className="bg-secondary border border-border rounded-lg p-6 mb-8 text-left">
            <h3 className="font-semibold text-primary mb-4">Order Summary</h3>
            <div className="space-y-2 text-sm">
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
                <span>Tax</span>
                <span className="font-mono">{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between font-semibold text-primary border-t border-border pt-2 mt-2">
                <span>Total</span>
                <span className="font-mono text-accent-primary">
                  {formatPrice(grandTotal)}
                </span>
              </div>
            </div>
          </div>

          <motion.a
            href="/"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-3 bg-accent-primary text-background rounded-lg font-semibold hover:bg-accent-secondary transition-colors"
          >
            Back to Home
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
          Checkout
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            {/* Steps */}
            <div className="flex gap-4 mb-12">
              {(["address", "payment"] as const).map((s, i) => (
                <motion.div
                  key={s}
                  className="flex items-center gap-4"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                      step === s || (step === ("success" as any) && i < 2)
                        ? "bg-accent-primary text-background"
                        : "bg-secondary border border-border text-text-secondary"
                    }`}
                  >
                    {i + 1}
                  </div>
                  <span className="capitalize font-semibold text-primary hidden sm:inline">
                    {s}
                  </span>
                  {i < 1 && <ChevronRight size={20} className="text-text-tertiary" />}
                </motion.div>
              ))}
            </div>

            {/* Address Step */}
            {step === "address" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 mb-8"
              >
                <div>
                  <h2 className="font-display text-2xl font-bold text-primary mb-6">
                    Delivery Address
                  </h2>

                  <div className="space-y-4">
                    {dummyUser.addresses.map((addr) => (
                      <motion.label
                        key={addr.id}
                        whileHover={{ scale: 1.01 }}
                        className="flex gap-4 p-6 bg-secondary border-2 rounded-lg cursor-pointer transition-colors"
                        style={{
                          borderColor:
                            selectedAddress === addr.id
                              ? "var(--accent-primary)"
                              : "var(--border)",
                        }}
                      >
                        <input
                          type="radio"
                          name="address"
                          value={addr.id}
                          checked={selectedAddress === addr.id}
                          onChange={() => setSelectedAddress(addr.id)}
                          className="w-5 h-5 mt-1"
                        />
                        <div className="flex-1">
                          <p className="font-semibold text-primary mb-1">
                            {addr.label} - {addr.name}
                          </p>
                          <p className="text-text-secondary text-sm">
                            {addr.line1}, {addr.line2}
                          </p>
                          <p className="text-text-secondary text-sm">
                            {addr.city}, {addr.state} {addr.pincode}
                          </p>
                          <p className="text-text-secondary text-sm mt-2">
                            {addr.phone}
                          </p>
                        </div>
                      </motion.label>
                    ))}
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setStep("payment")}
                  className="w-full bg-accent-primary text-background py-3 rounded-lg font-semibold hover:bg-accent-secondary transition-colors"
                >
                  Continue to Payment
                </motion.button>
              </motion.div>
            )}

            {/* Payment Step */}
            {step === "payment" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 mb-8"
              >
                <div>
                  <h2 className="font-display text-2xl font-bold text-primary mb-6">
                    Payment Method
                  </h2>

                  <div className="space-y-4">
                    {[
                      { id: "upi", label: "UPI", icon: "📱" },
                      { id: "card", label: "Card", icon: "💳" },
                      { id: "cod", label: "COD", icon: "📦" },
                    ].map((method) => (
                      <motion.label
                        key={method.id}
                        whileHover={{ scale: 1.01 }}
                        className="flex gap-4 p-6 bg-secondary border-2 rounded-lg cursor-pointer transition-colors"
                        style={{
                          borderColor:
                            paymentMethod === method.id
                              ? "var(--accent-primary)"
                              : "var(--border)",
                        }}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={method.id}
                          checked={paymentMethod === method.id}
                          onChange={() =>
                            setPaymentMethod(method.id as "upi" | "card" | "cod")
                          }
                          className="w-5 h-5 mt-1"
                        />
                        <div className="flex items-center gap-3">
                          <span className="text-3xl">{method.icon}</span>
                          <div>
                            <p className="font-semibold text-primary">
                              {method.label}
                            </p>
                            <p className="text-text-secondary text-sm">
                              {method.id === "upi" &&
                                "Pay using UPI apps"}
                              {method.id === "card" &&
                                "Credit or Debit Card"}
                              {method.id === "cod" &&
                                "Pay on delivery"}
                            </p>
                          </div>
                        </div>
                      </motion.label>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setStep("address")}
                    className="flex-1 border border-border text-text-secondary py-3 rounded-lg font-semibold hover:bg-tertiary transition-colors"
                  >
                    Back
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handlePlaceOrder}
                    className="flex-1 bg-accent-primary text-background py-3 rounded-lg font-semibold hover:bg-accent-secondary transition-colors"
                  >
                    Place Order
                  </motion.button>
                </div>
              </motion.div>
            )}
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

            <div className="space-y-4 mb-6 pb-6 border-b border-border max-h-64 overflow-y-auto">
              {items.map((item) => (
                <div key={item.productId} className="flex justify-between text-sm">
                  <span className="text-text-secondary">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-mono font-bold text-primary">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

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

            <div className="flex justify-between items-center">
              <span className="font-display font-bold text-primary text-lg">
                Total
              </span>
              <span className="font-mono font-bold text-accent-primary text-2xl">
                {formatPrice(grandTotal)}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
