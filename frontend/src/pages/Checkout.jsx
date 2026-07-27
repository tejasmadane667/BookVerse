import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, User, Hash, ArrowRight, ShieldCheck, CreditCard } from "lucide-react";

const fields = [
  { name: "fullName", label: "Full Name", placeholder: "John Doe", icon: User },
  { name: "mobile", label: "Mobile Number", placeholder: "+1 234 567 890", icon: Phone },
  { name: "email", label: "Email Address", placeholder: "john@example.com", icon: Mail },
  { name: "address", label: "Street Address", placeholder: "123 Bibliophile Way", icon: MapPin },
  { name: "city", label: "City", placeholder: "New York", icon: MapPin },
  { name: "pincode", label: "Pincode", placeholder: "10001", icon: Hash },
];

export default function Checkout() {
  const { total } = useCart();
  const deliveryFee = total > 1000 ? 0 : 50;

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-[#1a0405] py-12 lg:py-20 relative overflow-hidden"
    >
      <div className="galaxy-bg" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-12 space-y-4 text-center lg:text-left">
          <span className="inline-block text-[10px] font-black uppercase tracking-[0.3em] text-[#F2F2D8] bg-[#37090B] border border-[#F2F2D8]/10 px-3 py-1 rounded-full">
            Final Step
          </span>
          <h1 className="text-5xl font-black text-[#F2F2D8] tracking-tight neon-glow-primary">
            Complete your <span className="text-gradient">Purchase</span>
          </h1>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_400px]">
          {/* Checkout Form */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-[#37090B]/40 backdrop-blur-xl p-8 md:p-12 rounded-[48px] border border-[#F2F2D8]/10 shadow-2xl shadow-[#37090B]/20"
          >
            <div className="flex items-center gap-3 mb-10">
              <div className="h-10 w-10 rounded-xl bg-[#37090B] border border-[#F2F2D8]/10 flex items-center justify-center text-[#F2F2D8]">
                <MapPin size={20} />
              </div>
              <h2 className="text-2xl font-black text-[#F2F2D8]">Delivery Information</h2>
            </div>

            <form className="grid gap-6 sm:grid-cols-2">
              {fields.map((field) => (
                <div key={field.name} className={`space-y-2 ${field.name === "address" ? "sm:col-span-2" : ""}`}>
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-[#F2F2D8]/40 ml-1">
                    {field.label}
                  </label>
                  <div className="relative group">
                    <field.icon className="absolute left-5 top-1/2 -translate-y-1/2 text-[#F2F2D8]/30 group-focus-within:text-[#F2F2D8] transition-colors" size={18} />
                    <input
                      placeholder={field.placeholder}
                      className="w-full rounded-2xl border border-[#F2F2D8]/10 bg-[#37090B]/40 px-5 py-4 pl-14 text-sm font-bold text-[#F2F2D8] transition-all focus:bg-[#37090B]/60 focus:ring-4 focus:ring-[#F2F2D8]/5 outline-none backdrop-blur-sm shadow-sm"
                    />
                  </div>
                </div>
              ))}
            </form>
          </motion.div>

          {/* Payment Summary */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="cosmic-card p-8 space-y-8">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-[#37090B] border border-[#F2F2D8]/10 flex items-center justify-center text-[#F2F2D8]">
                  <CreditCard size={20} />
                </div>
                <h2 className="text-2xl font-black text-[#F2F2D8]">Order Summary</h2>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-sm font-bold">
                  <span className="text-[#F2F2D8]/40 uppercase tracking-widest">Subtotal</span>
                  <span className="text-[#F2F2D8] font-black">Rs. {total}</span>
                </div>
                <div className="flex justify-between text-sm font-bold">
                  <span className="text-[#F2F2D8]/40 uppercase tracking-widest">Shipping</span>
                  <span className={`${deliveryFee === 0 ? "text-emerald-500" : "text-[#F2F2D8]"} font-black`}>
                    {deliveryFee === 0 ? "FREE" : `Rs. ${deliveryFee}`}
                  </span>
                </div>
                <div className="h-px bg-[#F2F2D8]/5 my-4" />
                <div className="flex justify-between items-end">
                  <span className="text-xs font-black text-[#F2F2D8]/40 uppercase tracking-[0.2em]">Total to Pay</span>
                  <span className="text-4xl font-black text-[#F2F2D8] leading-none tracking-tight">
                    Rs. {total + deliveryFee}
                  </span>
                </div>
              </div>

              <Link
                to="/payment"
                className="btn-primary w-full h-16 text-lg group"
              >
                Continue to Payment
                <ArrowRight size={22} className="ml-2 transition-transform group-hover:translate-x-1" />
              </Link>

              <div className="flex flex-col items-center gap-4 pt-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-emerald-500/60" />
                  <span className="text-[10px] font-black text-[#F2F2D8]/20 uppercase tracking-[0.2em]">
                    End-to-End Encrypted
                  </span>
                </div>
                <div className="flex gap-4 opacity-20 grayscale invert">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.main>
  );
}
