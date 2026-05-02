import { useState } from "react";
import { motion } from "framer-motion";
import { Edit2, MapPin, Crown, LogOut } from "lucide-react";
import { dummyUser } from "@/lib/data/user";

export default function Profile() {
  const [activeTab, setActiveTab] = useState<"overview" | "addresses" | "settings">(
    "overview"
  );

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-8 pb-20">
      <div className="container max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-12"
        >
          <h1 className="font-display text-4xl font-bold text-[#1A1A1A] mb-2">
            My Account
          </h1>
          <p className="text-[#555]">Manage your profile and preferences</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-1"
          >
            {/* Profile Card */}
            <div className="bg-white border border-[#EFEFEF] rounded-2xl p-6 mb-6">
              <div className="w-20 h-20 rounded-full bg-[#B5451B] flex items-center justify-center text-white font-bold text-3xl mb-4 mx-auto">
                {dummyUser.name.charAt(0)}
              </div>
              <h3 className="font-display font-bold text-[#1A1A1A] text-center mb-1">
                {dummyUser.name}
              </h3>
              <p className="text-[#555] text-sm text-center mb-4">
                {dummyUser.email}
              </p>

              {/* Loyalty Tier */}
              <div className="bg-gradient-to-r from-[#FDF0EB] to-[#EFF8F8] rounded-lg p-4 text-center border-[#E8D5C8]">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Crown size={18} className="text-[#B5451B]" />
                  <p className="font-semibold text-[#B5451B]">
                    {dummyUser.tier}
                  </p>
                </div>
                <p className="text-[#555] text-xs">
                  {dummyUser.loyaltyPoints} points
                </p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-2">
              {(
                [
                  { id: "overview", label: "Overview" },
                  { id: "addresses", label: "Addresses" },
                  { id: "settings", label: "Settings" },
                ] as const
              ).map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  whileHover={{ x: 5 }}
                  className={`w-full text-left px-4 py-3 rounded-xl font-semibold transition-colors ${
                    activeTab === item.id
                      ? "bg-[#B5451B] text-white"
                      : "bg-white border border-[#EFEFEF] text-[#555] hover:bg-[#F5F5F5]"
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>

            {/* Logout */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full mt-6 px-4 py-3 border border-red-400 text-red-600 rounded-xl font-semibold hover:bg-red-50/10 transition-colors flex items-center justify-center gap-2"
            >
              <LogOut size={18} />
              Logout
            </motion.button>
          </motion.div>

          {/* Content */}
          <div className="lg:col-span-3">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Account Details */}
                <div className="bg-white border border-[#EFEFEF] rounded-2xl p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-display text-2xl font-bold text-[#1A1A1A]">
                      Account Details
                    </h2>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 hover:bg-[#F5F5F5] rounded-lg transition-colors"
                    >
                      <Edit2 size={20} className="text-[#555]" />
                    </motion.button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-[#999] text-sm mb-1">Full Name</p>
                      <p className="text-[#1A1A1A] font-semibold">{dummyUser.name}</p>
                    </div>
                    <div>
                      <p className="text-[#999] text-sm mb-1">Email</p>
                      <p className="text-[#1A1A1A] font-semibold">{dummyUser.email}</p>
                    </div>
                    <div>
                      <p className="text-[#999] text-sm mb-1">Phone</p>
                      <p className="text-[#1A1A1A] font-semibold">{dummyUser.phone}</p>
                    </div>
                    <div>
                      <p className="text-[#999] text-sm mb-1">Member Since</p>
                      <p className="text-[#1A1A1A] font-semibold">
                        {dummyUser.memberSince}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Loyalty Program */}
                <div className="bg-gradient-to-br from-[#FDF0EB] to-[#F0F8F8] border border-[#E8D5C8] rounded-2xl p-8">
                  <h2 className="font-display text-2xl font-bold text-[#1A1A1A] mb-6">
                    Loyalty Program
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <p className="text-[#999] text-sm mb-2">Current Points</p>
                      <p className="font-display text-4xl font-bold text-[#B5451B]">
                        {dummyUser.loyaltyPoints}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-[#999] text-sm mb-2">Tier</p>
                      <p className="font-display text-3xl font-bold text-[#1A1A1A]">
                        {dummyUser.tier}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-[#999] text-sm mb-2">
                        Points to Next Tier
                      </p>
                      <p className="font-display text-3xl font-bold text-[#2D7D7A]">
                        500
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 bg-white rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <p className="text-[#555] text-sm">Progress to Platinum</p>
                      <p className="text-[#555] text-sm">80%</p>
                    </div>
                    <div className="w-full bg-[#F5F5F5] rounded-full h-2">
                      <div
                        className="bg-[#B5451B] h-2 rounded-full"
                        style={{ width: "80%" }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Addresses Tab */}
            {activeTab === "addresses" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-display text-2xl font-bold text-[#1A1A1A]">
                    Saved Addresses
                  </h2>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-[#B5451B] text-white rounded-xl font-semibold hover:bg-[#D4622E] transition-colors"
                  >
                    Add Address
                  </motion.button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {dummyUser.addresses.map((addr, i) => (
                    <motion.div
                      key={addr.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.1 }}
                      className="bg-white border border-[#EFEFEF] rounded-2xl p-6"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <p className="font-semibold text-[#1A1A1A]">{addr.label}</p>
                          <p className="text-[#555] text-sm">{addr.name}</p>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="p-2 hover:bg-[#F5F5F5] rounded-lg transition-colors"
                        >
                          <Edit2 size={18} className="text-[#555]" />
                        </motion.button>
                      </div>

                      <p className="text-[#555] text-sm mb-1">
                        {addr.line1}, {addr.line2}
                      </p>
                      <p className="text-[#555] text-sm mb-3">
                        {addr.city}, {addr.state} {addr.pincode}
                      </p>
                      <p className="text-[#555] text-sm font-mono">
                        {addr.phone}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="bg-white border border-[#EFEFEF] rounded-2xl p-8">
                  <h2 className="font-display text-2xl font-bold text-[#1A1A1A] mb-6">
                    Preferences
                  </h2>

                  <div className="space-y-6">
                    {[
                      {
                        label: "Email Notifications",
                        description: "Receive order updates and promotions",
                        enabled: true,
                      },
                      {
                        label: "SMS Notifications",
                        description: "Get delivery updates via SMS",
                        enabled: false,
                      },
                      {
                        label: "Marketing Emails",
                        description: "Exclusive offers and new arrivals",
                        enabled: true,
                      },
                    ].map((pref, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between pb-6 border-b border-[#EFEFEF] last:border-b-0 last:pb-0"
                      >
                        <div>
                          <p className="font-semibold text-[#1A1A1A]">{pref.label}</p>
                          <p className="text-[#555] text-sm">
                            {pref.description}
                          </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            defaultChecked={pref.enabled}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-[#F5F5F5] peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#B5451B] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#B5451B]"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Danger Zone */}
                <div className="bg-red-50/10 border border-red-400/30 rounded-2xl p-8">
                  <h3 className="font-display text-xl font-bold text-red-600 mb-4">
                    Danger Zone
                  </h3>
                  <p className="text-[#555] mb-6">
                    Permanently delete your account and all associated data.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-2 border border-red-400 text-red-600 rounded-xl font-semibold hover:bg-red-50/10 transition-colors"
                  >
                    Delete Account
                  </motion.button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
