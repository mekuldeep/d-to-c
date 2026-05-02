import { motion } from "framer-motion";
import { Package, ChevronRight, ShoppingBag } from "lucide-react";
import { orders } from "@/lib/data/orders";
import { formatPrice, formatDate } from "@/lib/utils/format";

const statusStyles: Record<string, { bg: string; text: string; dot: string }> = {
  delivered:   { bg: "bg-green-50",  text: "text-green-700",  dot: "bg-green-500" },
  shipped:     { bg: "bg-blue-50",   text: "text-blue-700",   dot: "bg-blue-500" },
  processing:  { bg: "bg-amber-50",  text: "text-amber-700",  dot: "bg-amber-500" },
  cancelled:   { bg: "bg-red-50",    text: "text-red-700",    dot: "bg-red-500" },
  returned:    { bg: "bg-purple-50", text: "text-purple-700", dot: "bg-purple-500" },
};

export default function Orders() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-8 pb-20">
      <div className="container max-w-5xl mx-auto px-4">
        <div className="mb-8">
          <p className="text-[#999] text-sm mb-1">
            <a href="/" className="hover:text-[#B5451B]">Home</a> / Orders
          </p>
          <h1 className="font-display text-4xl font-bold text-[#1A1A1A]">My Orders</h1>
          <p className="text-[#666] mt-1">{orders.length} order{orders.length !== 1 ? "s" : ""} placed</p>
        </div>

        {orders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 bg-[#FDF0EB] rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag size={40} className="text-[#B5451B]" />
            </div>
            <h2 className="text-xl font-semibold text-[#1A1A1A] mb-2">No orders yet</h2>
            <p className="text-[#666] mb-8">Start shopping to see your orders here.</p>
            <a href="/products" className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#B5451B] text-white rounded-xl font-semibold hover:bg-[#D4622E] transition-colors shadow-md">
              Shop Now
            </a>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, i) => {
              const style = statusStyles[order.status] ?? { bg: "bg-gray-50", text: "text-gray-600", dot: "bg-gray-400" };
              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: i * 0.06 }}
                  className="bg-white border border-[#EFEFEF] rounded-2xl p-6 hover:shadow-md transition-shadow cursor-pointer group"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-[#FDF0EB] rounded-xl flex items-center justify-center shrink-0">
                          <Package size={18} className="text-[#B5451B]" />
                        </div>
                        <div>
                          <p className="font-bold text-[#1A1A1A] text-sm">{order.id}</p>
                          <p className="text-[#999] text-xs">{formatDate(order.date)}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-6 text-sm ml-13">
                        <div>
                          <p className="text-[#999] text-xs mb-0.5">Items</p>
                          <p className="text-[#1A1A1A] font-semibold">{order.itemCount} item{order.itemCount !== 1 ? "s" : ""}</p>
                        </div>
                        <div>
                          <p className="text-[#999] text-xs mb-0.5">Total</p>
                          <p className="text-[#B5451B] font-bold">{formatPrice(order.total)}</p>
                        </div>
                        <div>
                          <p className="text-[#999] text-xs mb-0.5">Payment</p>
                          <p className="text-[#1A1A1A] font-semibold">{order.paymentMethod}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${style.bg} ${style.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                        {order.statusLabel}
                      </span>
                      <ChevronRight size={18} className="text-[#CCC] group-hover:text-[#B5451B] transition-colors" />
                    </div>
                  </div>

                  {/* Items preview */}
                  <div className="mt-4 pt-4 border-t border-[#F5F5F5] flex gap-2">
                    {order.items.slice(0, 4).map((item) => (
                      <div key={item.productId} className="w-14 h-14 rounded-lg overflow-hidden bg-[#F5F5F5] shrink-0 border border-[#EFEFEF]">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                    ))}
                    {order.items.length > 4 && (
                      <div className="w-14 h-14 rounded-lg bg-[#F5F5F5] border border-[#EFEFEF] flex items-center justify-center shrink-0">
                        <span className="text-[#666] text-xs font-semibold">+{order.items.length - 4}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
