import { motion } from "framer-motion";
import { User, Mail, Lock, Phone, ArrowRight, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function Signup() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", password: "", confirmPassword: "" });
  const [showPwd, setShowPwd] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) { alert("Passwords do not match!"); return; }
    alert("Account created! Signup would connect to backend auth.");
  };

  const inputClass = "w-full pl-10 pr-4 py-3 bg-white border border-[#E0E0E0] rounded-xl text-[#1A1A1A] placeholder-[#BBB] focus:outline-none focus:border-[#B5451B] focus:ring-2 focus:ring-[#B5451B]/10 transition-all text-sm";

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex">
      {/* Left visual */}
      <div className="hidden lg:flex lg:w-5/12 relative overflow-hidden">
        <img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&q=85" alt="Fashion" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A1A]/70 to-[#B5451B]/50" />
        <div className="absolute inset-0 flex flex-col justify-end p-12">
          <h2 className="font-display text-4xl font-bold text-white mb-3">Join LuxeMarket</h2>
          <p className="text-white/70 text-base max-w-xs">Access exclusive deals, track orders, and shop premium brands tailored for you.</p>
        </div>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <p className="text-[#B5451B] text-sm font-semibold uppercase tracking-widest mb-2">LuxeMarket</p>
            <h1 className="font-display text-3xl font-bold text-[#1A1A1A]">Create Account</h1>
            <p className="text-[#666] mt-2 text-sm">
              Already have an account?{" "}
              <a href="/auth/login" className="text-[#B5451B] font-semibold hover:underline">Sign in</a>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { label: "Full Name", name: "name", type: "text", icon: User, placeholder: "Priya Mehta" },
              { label: "Email Address", name: "email", type: "email", icon: Mail, placeholder: "priya@example.com" },
              { label: "Phone Number", name: "phone", type: "tel", icon: Phone, placeholder: "+91 98765 43210" },
            ].map(({ label, name, type, icon: Icon, placeholder }) => (
              <div key={name}>
                <label className="block text-[#1A1A1A] text-sm font-medium mb-1.5">{label}</label>
                <div className="relative">
                  <Icon size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#AAA]" />
                  <input type={type} name={name} value={(formData as any)[name]} onChange={handleChange} placeholder={placeholder} required className={inputClass} />
                </div>
              </div>
            ))}

            <div>
              <label className="block text-[#1A1A1A] text-sm font-medium mb-1.5">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#AAA]" />
                <input type={showPwd ? "text" : "password"} name="password" value={formData.password} onChange={handleChange} placeholder="Min. 8 characters" required className={`${inputClass} pr-10`} />
                <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#AAA]">
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[#1A1A1A] text-sm font-medium mb-1.5">Confirm Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#AAA]" />
                <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="••••••••" required className={inputClass} />
              </div>
            </div>

            <label className="flex items-start gap-2.5 text-sm cursor-pointer">
              <input type="checkbox" required className="w-4 h-4 rounded border-[#DDD] accent-[#B5451B] mt-0.5" />
              <span className="text-[#666]">
                I agree to the{" "}
                <a href="#" className="text-[#B5451B] hover:underline">Terms of Service</a>
                {" "}and{" "}
                <a href="#" className="text-[#B5451B] hover:underline">Privacy Policy</a>
              </span>
            </label>

            <motion.button
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-[#B5451B] text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-[#D4622E] transition-colors shadow-md mt-2"
            >
              Create Account <ArrowRight size={17} />
            </motion.button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-[#E8E8E8]" />
            <span className="text-[#BBB] text-sm">or</span>
            <div className="flex-1 h-px bg-[#E8E8E8]" />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            className="w-full border border-[#E0E0E0] bg-white text-[#444] py-3.5 rounded-xl font-medium flex items-center justify-center gap-3 hover:border-[#CCC] hover:shadow-sm transition-all"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Sign up with Google
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
