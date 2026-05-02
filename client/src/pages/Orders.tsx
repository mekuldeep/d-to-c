import { motion } from "framer-motion";
import { Package, ChevronRight } from "lucide-react";
import { orders } from "@/lib/data/orders";
import { formatPrice, formatDate } from "@/lib/utils/format";

export default function Orders() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "text-success";
      case "shipped":
        return "text-vibrant-teal";
      case "processing":
        return "text-warning";
      case "cancelled":
        return "text-error";
      case "returned":
        return "text-vibrant-violet";
      default:
        return "text-text-secondary";
    }
  };

  const getStatusBgColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-success/10";
      case "shipped":
        return "bg-vibrant-teal/10";
      case "processing":
        return "bg-warning/10";
      case "cancelled":
        return "bg-error/10";
      case "returned":
        return "bg-vibrant-violet/10";
      default:
        return "bg-text-tertiary/10";
    }
  };

  return (
    <div className="min-h-screen bg-background pt-8 pb-20">
      <div className="container max-w-7xl mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="font-display text-4xl font-bold text-primary mb-12"
        >
          My Orders
        </motion.h1>

        {orders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-center py-12"
          >
            <Package size={64} className="mx-auto text-text-tertiary mb-4 opacity-50" />
            <p className="text-text-secondary">No orders yet</p>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, i) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="bg-secondary border border-border rounded-lg p-6 hover:border-accent-primary transition-colors cursor-pointer group"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  {/* Left */}
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-3">
                      <div>
                        <p className="font-mono text-accent-primary font-bold">
                          {order.id}
                        </p>
                        <p className="text-text-tertiary text-sm">
                          {formatDate(order.date)}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm">
                      <div>
                        <p className="text-text-tertiary">Items</p>
                        <p className="text-primary font-semibold">
                          {order.itemCount} item{order.itemCount !== 1 ? "s" : ""}
                        </p>
                      </div>
                      <div>
                        <p className="text-text-tertiary">Total</p>
                        <p className="font-mono font-bold text-accent-primary">
                          {formatPrice(order.total)}
                        </p>
                      </div>
                      <div>
                        <p className="text-text-tertiary">Payment</p>
                        <p className="text-primary font-semibold">
                          {order.paymentMethod}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right */}
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBgColor(
                          order.status
                        )} ${getStatusColor(order.status)}`}
                      >
                        {order.statusLabel}
                      </div>
                    </div>
                    <ChevronRight
                      size={20}
                      className="text-text-tertiary group-hover:text-accent-primary transition-colors"
                    />
                  </div>
                </div>

                {/* Items Preview */}
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex gap-3">
                    {order.items.slice(0, 3).map((item) => (
                      <div
                        key={item.productId}
                        className="w-16 h-16 rounded-lg overflow-hidden bg-tertiary flex-shrink-0"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                    {order.items.length > 3 && (
                      <div className="w-16 h-16 rounded-lg bg-tertiary flex items-center justify-center flex-shrink-0">
                        <p className="text-text-secondary font-semibold">
                          +{order.items.length - 3}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
