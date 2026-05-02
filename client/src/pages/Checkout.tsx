import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, CreditCard, Smartphone, Package, MapPin, ShieldCheck, ArrowLeft, ArrowRight } from "lucide-react";
import { useLocation } from "wouter";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils/format";
import { dummyUser } from "@/lib/data/user";

export default function Checkout() {
  const [step, setStep] = useState<"address" | "payment">("address");
  const [selectedAddress, setSelectedAddress] = useState(dummyUser.addresses[0].id);
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "cod">("upi");
  const [, setLocation] = useLocation();

  const { items, getTotalPrice, clearCart } = useCartStore();
  const total = getTotalPrice();
  const shipping = total > 999 ? 0 : 99;
  const tax = Math.round(total * 0.1);
  const grandTotal = total + shipping + tax;

  if (items.length === 0) {
    setLocation("/cart");
    return null;
  }

  const handlePlaceOrder = () => {
    // In a real app, you'd call your API here
    // clearCart(); // We'll clear it after showing success usually, or before redirect
    setLocation("/order-success");
    setTimeout(() => {
        clearCart();
    }, 500);
  };

  const steps = [
    { id: "address", label: "Shipping", icon: MapPin },
    { id: "payment", label: "Payment", icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-8 pb-20">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <p className="text-[#999] text-sm mb-1">
            <a href="/cart" className="hover:text-[#B5451B]">Cart</a> / Checkout
          </p>
          <h1 className="font-display text-4xl font-bold text-[#1A1A1A]">Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Step Indicator */}
            <div className="flex items-center gap-4 mb-10 bg-white p-4 rounded-2xl border border-[#EFEFEF]">
              {steps.map((s, i) => (
                <div key={s.id} className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    step === s.id ? "bg-[#B5451B] text-white shadow-lg" : "bg-[#F5F5F5] text-[#999]"
                  }`}>
                    <s.icon size={20} />
                  </div>
                  <span className={`font-semibold text-sm ${step === s.id ? "text-[#1A1A1A]" : "text-[#999]"}`}>
                    {s.label}
                  </span>
                  {i < steps.length - 1 && <ChevronRight size={16} className="text-[#DDD] mx-2" />}
                </div>
              ))}
            </div>

            {/* Address Step */}
            {step === "address" && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="bg-white border border-[#EFEFEF] rounded-2xl p-6 md:p-8">
                  <h2 className="text-xl font-bold text-[#1A1A1A] mb-6 flex items-center gap-2">
                     Select Shipping Address
                  </h2>
                  <div className="grid grid-cols-1 gap-4">
                    {dummyUser.addresses.map((addr) => (
                      <label
                        key={addr.id}
                        className={`relative flex gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${
                          selectedAddress === addr.id
                            ? "border-[#B5451B] bg-[#FDF0EB]"
                            : "border-[#EFEFEF] bg-white hover:border-[#D0D0D0]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="address"
                          value={addr.id}
                          checked={selectedAddress === addr.id}
                          onChange={() => setSelectedAddress(addr.id)}
                          className="sr-only"
                        />
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-1 shrink-0 ${
                          selectedAddress === addr.id ? "border-[#B5451B]" : "border-[#DDD]"
                        }`}>
                          {selectedAddress === addr.id && <div className="w-2.5 h-2.5 rounded-full bg-[#B5451B]" />}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                             <p className="font-bold text-[#1A1A1A]">{addr.label}</p>
                             <span className="text-[10px] font-bold px-2 py-0.5 bg-white border border-[#EFEFEF] rounded-full text-[#B5451B] uppercase tracking-wide">Primary</span>
                          </div>
                          <p className="text-[#1A1A1A] font-medium text-sm mb-1">{addr.name}</p>
                          <p className="text-[#666] text-sm leading-relaxed">
                            {addr.line1}, {addr.line2}<br />
                            {addr.city}, {addr.state} {addr.pincode}
                          </p>
                          <p className="text-[#888] text-xs mt-3 font-mono">{addr.phone}</p>
                        </div>
                      </label>
                    ))}
                    
                    <button className="flex items-center justify-center gap-2 p-5 rounded-2xl border-2 border-dashed border-[#EFEFEF] text-[#888] hover:border-[#B5451B] hover:text-[#B5451B] transition-all group">
                       <span className="w-8 h-8 rounded-full bg-[#F5F5F5] group-hover:bg-[#FDF0EB] flex items-center justify-center transition-colors">+</span>
                       <span className="font-semibold text-sm">Add New Address</span>
                    </button>
                  </div>
                </div>

                <div className="flex justify-end">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setStep("payment")}
                    className="px-10 py-4 bg-[#B5451B] text-white rounded-xl font-bold flex items-center gap-2 shadow-lg hover:bg-[#D4622E] transition-all"
                  >
                    Continue to Payment <ArrowRight size={18} />
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* Payment Step */}
            {step === "payment" && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="bg-white border border-[#EFEFEF] rounded-2xl p-6 md:p-8">
                  <h2 className="text-xl font-bold text-[#1A1A1A] mb-6">Payment Method</h2>
                  <div className="space-y-4">
                    {[
                      { id: "upi", label: "UPI (Google Pay, PhonePe, etc.)", sub: "Fast & Secure via BHIM UPI", icon: Smartphone },
                      { id: "card", label: "Credit / Debit Card", sub: "Visa, Mastercard, RuPay supported", icon: CreditCard },
                      { id: "cod", label: "Cash on Delivery", sub: "Pay when you receive your order", icon: Package },
                    ].map((method) => (
                      <label
                        key={method.id}
                        className={`relative flex items-center gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${
                          paymentMethod === method.id
                            ? "border-[#B5451B] bg-[#FDF0EB]"
                            : "border-[#EFEFEF] bg-white hover:border-[#D0D0D0]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={method.id}
                          checked={paymentMethod === method.id}
                          onChange={() => setPaymentMethod(method.id as any)}
                          className="sr-only"
                        />
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          paymentMethod === method.id ? "border-[#B5451B]" : "border-[#DDD]"
                        }`}>
                          {paymentMethod === method.id && <div className="w-2.5 h-2.5 rounded-full bg-[#B5451B]" />}
                        </div>
                        <div className="w-12 h-12 bg-[#F5F5F5] rounded-xl flex items-center justify-center shrink-0">
                          <method.icon size={24} className={paymentMethod === method.id ? "text-[#B5451B]" : "text-[#999]"} />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-[#1A1A1A]">{method.label}</p>
                          <p className="text-[#666] text-sm">{method.sub}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setStep("address")}
                    className="flex-1 bg-white border border-[#E8E8E8] text-[#666] py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:border-[#B5451B] hover:text-[#B5451B] transition-all"
                  >
                    <ArrowLeft size={18} /> Back
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handlePlaceOrder}
                    className="flex-[2] bg-[#B5451B] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg hover:bg-[#D4622E] transition-all"
                  >
                    Complete Purchase <ShieldCheck size={20} />
                  </motion.button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar Summary */}
          <div className="space-y-6">
            <div className="bg-white border border-[#EFEFEF] rounded-2xl p-6 sticky top-28">
              <h2 className="font-display text-xl font-bold text-[#1A1A1A] mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {items.map((item) => (
                  <div key={item.productId} className="flex gap-4">
                    <div className="w-14 h-14 bg-[#F5F5F5] rounded-lg overflow-hidden shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-[#1A1A1A] truncate">{item.name}</p>
                      <p className="text-[#888] text-xs">Qty: {item.quantity}</p>
                      <p className="text-[#B5451B] font-bold text-sm mt-0.5">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mb-6 pb-6 border-b border-[#F5F5F5]">
                <div className="flex justify-between text-sm text-[#666]">
                  <span>Subtotal</span>
                  <span className="font-medium text-[#1A1A1A]">{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-sm text-[#666]">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? "text-green-600 font-bold" : "font-medium text-[#1A1A1A]"}>
                    {shipping === 0 ? "FREE" : formatPrice(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-sm text-[#666]">
                  <span>GST (10%)</span>
                  <span className="font-medium text-[#1A1A1A]">{formatPrice(tax)}</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <span className="font-bold text-[#1A1A1A] text-lg">Total Amount</span>
                <span className="font-bold text-[#B5451B] text-2xl">{formatPrice(grandTotal)}</span>
              </div>

              <div className="bg-[#FDF0EB] rounded-xl p-4 flex items-start gap-3">
                <ShieldCheck size={20} className="text-[#B5451B] shrink-0" />
                <p className="text-[11px] text-[#B5451B] leading-relaxed">
                  Your payment information is encrypted and processed securely. We never store your full card details.
                </p>
              </div>
            </div>
            
            <div className="text-center">
               <p className="text-[#AAA] text-xs flex items-center justify-center gap-2">
                  <ShieldCheck size={12} /> SSL Secure Connection
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
