import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Home, ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-[#FAFAFA] px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-lg"
      >
        {/* 404 visual */}
        <div className="relative mb-8 inline-block">
          <p className="font-display text-[120px] md:text-[160px] font-bold text-[#F0F0F0] leading-none select-none">
            404
          </p>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 bg-[#FDF0EB] rounded-2xl flex items-center justify-center">
              <Search size={36} className="text-[#B5451B]" />
            </div>
          </div>
        </div>

        <h1 className="font-display text-3xl font-bold text-[#1A1A1A] mb-3">
          Page Not Found
        </h1>
        <p className="text-[#666] mb-8 text-base leading-relaxed">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setLocation("/")}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-[#B5451B] text-white rounded-xl font-semibold hover:bg-[#D4622E] transition-colors shadow-md"
          >
            <Home size={17} />
            Go to Home
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => window.history.back()}
            className="flex items-center justify-center gap-2 px-6 py-3 border border-[#E0E0E0] bg-white text-[#444] rounded-xl font-semibold hover:border-[#B5451B] hover:text-[#B5451B] transition-colors"
          >
            <ArrowLeft size={17} />
            Go Back
          </motion.button>
        </div>

        {/* Quick links */}
        <div className="mt-10 pt-8 border-t border-[#E8E8E8]">
          <p className="text-[#AAA] text-sm mb-4">Or explore our collections</p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              { label: "Women", href: "/category/women" },
              { label: "Men", href: "/category/men" },
              { label: "Beauty", href: "/category/beauty" },
              { label: "Accessories", href: "/category/accessories" },
              { label: "Sale", href: "/products?sale=true" },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="px-4 py-1.5 bg-white border border-[#E8E8E8] rounded-full text-sm text-[#555] hover:border-[#B5451B] hover:text-[#B5451B] transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
