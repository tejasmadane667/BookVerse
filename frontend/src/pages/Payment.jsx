import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CreditCard, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Lock, 
  Smartphone, 
  Building2,
  AlertCircle
} from "lucide-react";

export default function Payment() {
  const [paid, setPaid] = useState(false);
  const [method, setMethod] = useState("card");
  const [loading, setLoading] = useState(false);
  const { clearCart, total } = useCart();
  const deliveryFee = total > 1000 ? 0 : 50;

  async function handlePayment() {
    setLoading(true);
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    setPaid(true);
    clearCart();
    setLoading(false);
  }

  const paymentMethods = [
    { id: "card", label: "Credit / Debit Card", icon: CreditCard },
    { id: "upi", label: "UPI Payment", icon: Smartphone },
    { id: "net", label: "Net Banking", icon: Building2 },
  ];

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-[#1a0405] py-12 lg:py-24 relative overflow-hidden"
    >
      <div className="galaxy-bg" />
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <AnimatePresence mode="wait">
          {paid ? (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="cosmic-card p-12 lg:p-20 text-center space-y-8 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-emerald-500" />
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 12, stiffness: 200, delay: 0.2 }}
                className="h-24 w-24 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto border border-emerald-500/20"
              >
                <CheckCircle2 size={56} strokeWidth={1.5} />
              </motion.div>
              
              <div className="space-y-4">
                <h1 className="text-5xl font-black text-[#F2F2D8] tracking-tight neon-glow-primary">Payment Successful</h1>
                <p className="text-xl text-[#F2F2D8]/40 font-medium max-w-md mx-auto leading-relaxed">
                  Your order has been confirmed and is being prepared for dispatch. We've sent the details to your email.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link to="/orders" className="btn-primary px-10 h-16 text-lg group">
                  Track Your Order
                  <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link to="/" className="btn-secondary px-10 h-16 text-lg hover:bg-[#F2F2D8]/10">
                  Back to Home
                </Link>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="payment"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-10"
            >
              <div className="space-y-4 text-center lg:text-left">
                <span className="inline-block text-[10px] font-black uppercase tracking-[0.3em] text-[#F2F2D8] bg-[#37090B] border border-[#F2F2D8]/10 px-3 py-1 rounded-full">
                  Secure Checkout
                </span>
                <h1 className="text-5xl font-black text-[#F2F2D8] tracking-tight neon-glow-primary">Payment <span className="text-gradient">Method</span></h1>
              </div>

              <div className="grid gap-8 lg:grid-cols-[1fr_320px] items-start">
                <div className="bg-[#37090B]/40 backdrop-blur-xl p-8 md:p-12 rounded-[48px] border border-[#F2F2D8]/10 shadow-2xl shadow-[#37090B]/20 space-y-10">
                  <div className="flex flex-wrap gap-4">
                    {paymentMethods.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setMethod(m.id)}
                        className={`flex-1 min-w-[140px] h-14 rounded-2xl flex items-center justify-center gap-3 text-sm font-black uppercase tracking-widest transition-all ${
                          method === m.id 
                          ? "bg-[#F2F2D8] text-[#37090B] shadow-xl shadow-[#37090B]/20" 
                          : "bg-[#37090B]/60 border border-[#F2F2D8]/10 text-[#F2F2D8]/40 hover:bg-[#37090B]/80 hover:text-[#F2F2D8]"
                        }`}
                      >
                        <m.icon size={18} />
                        {m.id === "card" ? "Card" : m.id === "upi" ? "UPI" : "Net"}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-6">
                    {method === "card" ? (
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <label className="text-xs font-black uppercase tracking-widest text-[#F2F2D8]/40 ml-1">Card Number</label>
                          <div className="relative group">
                            <CreditCard className="absolute left-5 top-1/2 -translate-y-1/2 text-[#F2F2D8]/30 group-focus-within:text-[#F2F2D8] transition-colors" size={20} />
                            <input className="w-full rounded-2xl border border-[#F2F2D8]/10 bg-[#37090B]/40 px-5 py-4 pl-14 text-sm font-bold text-[#F2F2D8] transition-all focus:bg-[#37090B]/60 focus:ring-4 focus:ring-[#F2F2D8]/5 outline-none backdrop-blur-sm shadow-sm" placeholder="4242 4242 4242 4242" />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-[#F2F2D8]/40 ml-1">Expiry Date</label>
                            <input className="w-full rounded-2xl border border-[#F2F2D8]/10 bg-[#37090B]/40 px-5 py-4 text-sm font-bold text-[#F2F2D8] transition-all focus:bg-[#37090B]/60 focus:ring-4 focus:ring-[#F2F2D8]/5 outline-none backdrop-blur-sm shadow-sm" placeholder="MM / YY" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-[#F2F2D8]/40 ml-1">CVV Code</label>
                            <input className="w-full rounded-2xl border border-[#F2F2D8]/10 bg-[#37090B]/40 px-5 py-4 text-sm font-bold text-[#F2F2D8] transition-all focus:bg-[#37090B]/60 focus:ring-4 focus:ring-[#F2F2D8]/5 outline-none backdrop-blur-sm shadow-sm" placeholder="***" type="password" />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-[#F2F2D8]/40 ml-1">UPI ID / Mobile</label>
                        <div className="relative group">
                          <Smartphone className="absolute left-5 top-1/2 -translate-y-1/2 text-[#F2F2D8]/30 group-focus-within:text-[#F2F2D8] transition-colors" size={20} />
                          <input className="w-full rounded-2xl border border-[#F2F2D8]/10 bg-[#37090B]/40 px-5 py-4 pl-14 text-sm font-bold text-[#F2F2D8] transition-all focus:bg-[#37090B]/60 focus:ring-4 focus:ring-[#F2F2D8]/5 outline-none backdrop-blur-sm shadow-sm" placeholder="username@bank / +91..." />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="p-6 rounded-3xl bg-[#F2F2D8]/5 border border-[#F2F2D8]/10 flex gap-4">
                    <ShieldCheck className="text-[#F2F2D8]/60 flex-shrink-0" size={24} />
                    <p className="text-sm font-medium text-[#F2F2D8]/40 leading-relaxed">
                      Your payment information is processed securely. We do not store any sensitive card or bank details on our servers.
                    </p>
                  </div>
                </div>

                <div className="cosmic-card p-8 space-y-8">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-[#37090B] border border-[#F2F2D8]/10 flex items-center justify-center text-[#F2F2D8]">
                      <Lock size={20} />
                    </div>
                    <h2 className="text-2xl font-black text-[#F2F2D8]">Total</h2>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between text-sm font-bold">
                      <span className="text-[#F2F2D8]/40 uppercase tracking-widest">Amount</span>
                      <span className="text-[#F2F2D8] font-black">Rs. {total + deliveryFee}</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold">
                      <span className="text-[#F2F2D8]/40 uppercase tracking-widest">Tax (GST)</span>
                      <span className="text-[#F2F2D8] font-black">Rs. 0</span>
                    </div>
                    <div className="h-px bg-[#F2F2D8]/5 my-4" />
                    <div className="flex justify-between items-end">
                      <span className="text-xs font-black text-[#F2F2D8]/40 uppercase tracking-[0.2em]">Payable</span>
                      <span className="text-4xl font-black text-[#F2F2D8] leading-none tracking-tight">
                        Rs. {total + deliveryFee}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={handlePayment}
                    disabled={loading}
                    className="btn-primary w-full h-16 text-lg group"
                  >
                    {loading ? (
                      <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#F2F2D8] border-t-transparent" />
                    ) : (
                      <>
                        Confirm Payment
                        <ArrowRight size={22} className="ml-2 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-2 pt-2">
                    <AlertCircle size={14} className="text-[#F2F2D8]/20" />
                    <span className="text-[10px] font-black text-[#F2F2D8]/20 uppercase tracking-[0.2em]">
                      Demo Transaction only
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.main>
  );
}
