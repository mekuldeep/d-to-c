import { useState } from "react";
import { motion } from "framer-motion";
import { Edit2, MapPin, Crown, LogOut } from "lucide-react";
import { dummyUser } from "@/lib/data/user";

export default function Profile() {
  const [activeTab, setActiveTab] = useState<"overview" | "addresses" | "settings">(
    "overview"
  );

  return (
    <div className="min-h-screen bg-background pt-8 pb-20">
      <div className="container max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-12"
        >
          <h1 className="font-display text-4xl font-bold text-primary mb-2">
            My Account
          </h1>
          <p className="text-text-secondary">Manage your profile and preferences</p>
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
            <div className="bg-secondary border border-border rounded-lg p-6 mb-6">
              <div className="w-20 h-20 rounded-full bg-accent-primary flex items-center justify-center text-background font-bold text-3xl mb-4 mx-auto">
                {dummyUser.name.charAt(0)}
              </div>
              <h3 className="font-display font-bold text-primary text-center mb-1">
                {dummyUser.name}
              </h3>
              <p className="text-text-secondary text-sm text-center mb-4">
                {dummyUser.email}
              </p>

              {/* Loyalty Tier */}
              <div className="bg-gradient-to-r from-accent-primary/20 to-vibrant-teal/20 rounded-lg p-4 text-center border border-accent-primary/30">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Crown size={18} className="text-accent-primary" />
                  <p className="font-semibold text-accent-primary">
                    {dummyUser.tier}
                  </p>
                </div>
                <p className="text-text-secondary text-xs">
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
                  className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition-colors ${
                    activeTab === item.id
                      ? "bg-accent-primary text-background"
                      : "bg-secondary border border-border text-text-secondary hover:bg-tertiary"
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
              className="w-full mt-6 px-4 py-3 border border-error text-error rounded-lg font-semibold hover:bg-error/10 transition-colors flex items-center justify-center gap-2"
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
                <div className="bg-secondary border border-border rounded-lg p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-display text-2xl font-bold text-primary">
                      Account Details
                    </h2>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 hover:bg-tertiary rounded-lg transition-colors"
                    >
                      <Edit2 size={20} className="text-text-secondary" />
                    </motion.button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-text-tertiary text-sm mb-1">Full Name</p>
                      <p className="text-primary font-semibold">{dummyUser.name}</p>
                    </div>
                    <div>
                      <p className="text-text-tertiary text-sm mb-1">Email</p>
                      <p className="text-primary font-semibold">{dummyUser.email}</p>
                    </div>
                    <div>
                      <p className="text-text-tertiary text-sm mb-1">Phone</p>
                      <p className="text-primary font-semibold">{dummyUser.phone}</p>
                    </div>
                    <div>
                      <p className="text-text-tertiary text-sm mb-1">Member Since</p>
                      <p className="text-primary font-semibold">
                        {dummyUser.memberSince}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Loyalty Program */}
                <div className="bg-gradient-to-br from-accent-primary/10 to-vibrant-teal/10 border border-accent-primary/30 rounded-lg p-8">
                  <h2 className="font-display text-2xl font-bold text-primary mb-6">
                    Loyalty Program
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <p className="text-text-tertiary text-sm mb-2">Current Points</p>
                      <p className="font-display text-4xl font-bold text-accent-primary">
                        {dummyUser.loyaltyPoints}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-text-tertiary text-sm mb-2">Tier</p>
                      <p className="font-display text-3xl font-bold text-primary">
                        {dummyUser.tier}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-text-tertiary text-sm mb-2">
                        Points to Next Tier
                      </p>
                      <p className="font-display text-3xl font-bold text-vibrant-teal">
                        500
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 bg-secondary rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <p className="text-text-secondary text-sm">Progress to Platinum</p>
                      <p className="text-text-secondary text-sm">80%</p>
                    </div>
                    <div className="w-full bg-tertiary rounded-full h-2">
                      <div
                        className="bg-accent-primary h-2 rounded-full"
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
                  <h2 className="font-display text-2xl font-bold text-primary">
                    Saved Addresses
                  </h2>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-accent-primary text-background rounded-lg font-semibold hover:bg-accent-secondary transition-colors"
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
                      className="bg-secondary border border-border rounded-lg p-6"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <p className="font-semibold text-primary">{addr.label}</p>
                          <p className="text-text-secondary text-sm">{addr.name}</p>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="p-2 hover:bg-tertiary rounded-lg transition-colors"
                        >
                          <Edit2 size={18} className="text-text-secondary" />
                        </motion.button>
                      </div>

                      <p className="text-text-secondary text-sm mb-1">
                        {addr.line1}, {addr.line2}
                      </p>
                      <p className="text-text-secondary text-sm mb-3">
                        {addr.city}, {addr.state} {addr.pincode}
                      </p>
                      <p className="text-text-secondary text-sm font-mono">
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
                <div className="bg-secondary border border-border rounded-lg p-8">
                  <h2 className="font-display text-2xl font-bold text-primary mb-6">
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
                        className="flex items-center justify-between pb-6 border-b border-border last:border-b-0 last:pb-0"
                      >
                        <div>
                          <p className="font-semibold text-primary">{pref.label}</p>
                          <p className="text-text-secondary text-sm">
                            {pref.description}
                          </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            defaultChecked={pref.enabled}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-tertiary peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-accent-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-primary"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Danger Zone */}
                <div className="bg-error/10 border border-error/30 rounded-lg p-8">
                  <h3 className="font-display text-xl font-bold text-error mb-4">
                    Danger Zone
                  </h3>
                  <p className="text-text-secondary mb-6">
                    Permanently delete your account and all associated data.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-2 border border-error text-error rounded-lg font-semibold hover:bg-error/10 transition-colors"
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
