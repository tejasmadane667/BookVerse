import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, Receipt, Truck, ShieldCheck } from "lucide-react";

export default function Cart() {
  const { cart, updateQty, removeItem, total, clearCart } = useCart();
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
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between text-center md:text-left">
          <div className="space-y-4">
            <span className="inline-block text-[10px] font-black uppercase tracking-[0.3em] text-[#F2F2D8] bg-[#37090B] border border-[#F2F2D8]/10 px-3 py-1 rounded-full">
              Your Selection
            </span>
            <h1 className="text-5xl font-black text-[#F2F2D8] tracking-tight">
              Shopping <span className="text-gradient">Cart</span>
            </h1>
          </div>
          {cart.length > 0 && (
            <button
              onClick={clearCart}
              className="group inline-flex items-center gap-2 rounded-2xl border-2 border-rose-500/20 bg-rose-500/10 px-6 py-3 text-sm font-black text-rose-400 transition-all hover:bg-rose-500 hover:text-[#F2F2D8] hover:border-rose-500"
            >
              <Trash2 size={18} className="transition-transform group-hover:rotate-12" />
              Clear Cart
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-32 space-y-8 rounded-[48px] border-2 border-dashed border-[#F2F2D8]/10 bg-[#37090B]/20 backdrop-blur-md"
          >
            <div className="h-32 w-32 rounded-full bg-[#37090B]/40 flex items-center justify-center text-[#F2F2D8]/20 relative border border-[#F2F2D8]/10">
              <ShoppingBag size={56} strokeWidth={1.5} />
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-2 -right-2 h-10 w-10 rounded-full bg-[#37090B] flex items-center justify-center text-[#F2F2D8] border border-[#F2F2D8]/20 shadow-lg"
              >
                <Plus size={20} strokeWidth={3} />
              </motion.div>
            </div>
            <div className="text-center space-y-3">
              <h3 className="text-3xl font-black text-[#F2F2D8]">Your cart is empty</h3>
              <p className="text-[#F2F2D8]/40 font-medium text-lg max-w-sm mx-auto">
                Looks like you haven't added any masterpieces to your collection yet.
              </p>
            </div>
            <Link to="/books" className="btn-primary px-10 h-16 text-lg group">
              Start Browsing
              <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1fr_380px] items-start">
            {/* Items List */}
            <div className="space-y-6">
              <AnimatePresence mode="popLayout">
                {cart.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95, x: -20 }}
                    className="group cosmic-card p-6"
                  >
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                      <div className="relative overflow-hidden rounded-[24px] aspect-[4/5] sm:w-32 flex-shrink-0 border border-[#F2F2D8]/10">
                        <img
                          src={item.img}
                          alt={item.title}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </div>
                      
                      <div className="flex-1 space-y-4">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-[#F2F2D8] bg-[#37090B]/60 border border-[#F2F2D8]/10 px-2 py-0.5 rounded-md">
                              {item.category}
                            </span>
                            <h3 className="text-xl font-black text-[#F2F2D8] mt-2 leading-tight group-hover:neon-glow-secondary transition-all">
                              {item.title}
                            </h3>
                            <p className="text-sm font-bold text-[#F2F2D8]/40">by {item.author}</p>
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="h-10 w-10 flex items-center justify-center rounded-xl text-[#F2F2D8]/20 hover:text-rose-400 hover:bg-rose-500/10 transition-all border border-[#F2F2D8]/5 hover:border-rose-500/20"
                          >
                            <Trash2 size={20} />
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-6 pt-2">
                          <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-[#F2F2D8]/40 uppercase tracking-widest">Unit Price</span>
                            <span className="text-xl font-black text-[#F2F2D8]">Rs. {item.price}</span>
                          </div>

                          <div className="flex items-center gap-4 bg-[#37090B]/40 p-1.5 rounded-2xl border border-[#F2F2D8]/10">
                            <button
                              onClick={() => updateQty(item.id, Math.max(1, item.qty - 1))}
                              className="h-10 w-10 flex items-center justify-center rounded-xl bg-[#37090B]/60 text-[#F2F2D8] border border-[#F2F2D8]/10 shadow-sm hover:bg-[#37090B] active:scale-90 transition-all"
                            >
                              <Minus size={16} strokeWidth={3} />
                            </button>
                            <span className="w-8 text-center text-sm font-black text-[#F2F2D8]">{item.qty}</span>
                            <button
                              onClick={() => updateQty(item.id, item.qty + 1)}
                              className="h-10 w-10 flex items-center justify-center rounded-xl bg-[#37090B]/60 text-[#F2F2D8] border border-[#F2F2D8]/10 shadow-sm hover:bg-[#37090B] active:scale-90 transition-all"
                            >
                              <Plus size={16} strokeWidth={3} />
                            </button>
                          </div>

                          <div className="flex flex-col items-end">
                            <span className="text-[10px] font-bold text-[#F2F2D8]/40 uppercase tracking-widest">Subtotal</span>
                            <span className="text-xl font-black text-[#F2F2D8]">Rs. {item.price * item.qty}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Summary Sidebar */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="sticky top-32 space-y-6"
            >
              <div className="cosmic-card p-8 space-y-8">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-[#37090B] border border-[#F2F2D8]/10 flex items-center justify-center text-[#F2F2D8]">
                    <Receipt size={20} />
                  </div>
                  <h2 className="text-2xl font-black text-[#F2F2D8]">Order Summary</h2>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-[#F2F2D8]/40 uppercase tracking-widest">Subtotal</span>
                    <span className="text-[#F2F2D8] font-black">Rs. {total}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-[#F2F2D8]/40 uppercase tracking-widest">Delivery Fee</span>
                    <span className={`${deliveryFee === 0 ? "text-emerald-500" : "text-[#F2F2D8]"} font-black`}>
                      {deliveryFee === 0 ? "FREE" : `Rs. ${deliveryFee}`}
                    </span>
                  </div>
                  {deliveryFee > 0 && (
                    <div className="p-4 rounded-2xl bg-[#37090B]/40 border border-[#F2F2D8]/10 flex gap-3">
                      <Truck size={18} className="text-[#F2F2D8]/60 flex-shrink-0" />
                      <p className="text-[10px] font-bold text-[#F2F2D8]/40 leading-relaxed uppercase tracking-widest">
                        Add Rs. {1000 - total} more for free delivery
                      </p>
                    </div>
                  )}
                  <div className="h-px bg-[#F2F2D8]/5 my-4" />
                  <div className="flex justify-between items-end">
                    <span className="text-xs font-black text-[#F2F2D8]/40 uppercase tracking-[0.2em]">Grand Total</span>
                    <span className="text-4xl font-black text-[#F2F2D8] leading-none tracking-tight">
                      Rs. {total + deliveryFee}
                    </span>
                  </div>
                </div>

                <Link
                  to="/checkout"
                  className="btn-primary w-full h-16 text-lg group"
                >
                  Checkout Now
                  <ArrowRight size={22} className="ml-2 transition-transform group-hover:translate-x-1" />
                </Link>

                <div className="flex items-center justify-center gap-4 pt-2">
                  <ShieldCheck size={16} className="text-emerald-500/60" />
                  <span className="text-[10px] font-black text-[#F2F2D8]/20 uppercase tracking-[0.2em]">
                    Secure Checkout Guaranteed
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </motion.main>
  );
}
