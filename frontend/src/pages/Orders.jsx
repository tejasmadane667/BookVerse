import React from "react";
import { motion } from "framer-motion";
import { 
  Package, 
  Truck, 
  CheckCircle2, 
  Clock, 
  ChevronRight, 
  ExternalLink,
  ShoppingBag,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";

const dummyOrders = [
  {
    id: "BV1001",
    date: "May 12, 2026",
    status: "Delivered",
    total: 1299,
    items: 3,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=200",
  },
  {
    id: "BV1002",
    date: "May 14, 2026",
    status: "In Transit",
    total: 849,
    items: 1,
    image: "https://images.unsplash.com/photo-1589998059171-988d887df64e?q=80&w=200",
  },
  {
    id: "BV1003",
    date: "May 15, 2026",
    status: "Processing",
    total: 2150,
    items: 5,
    image: "https://images.unsplash.com/photo-1543004218-ee14110497f9?q=80&w=200",
  },
];

const statusConfig = {
  "Delivered": { color: "text-emerald-600", bg: "bg-emerald-50", icon: CheckCircle2 },
  "In Transit": { color: "text-blue-600", bg: "bg-blue-50", icon: Truck },
  "Processing": { color: "text-amber-600", bg: "bg-amber-50", icon: Clock },
};

export default function Orders() {
  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-[#1a0405] py-12 lg:py-24 relative overflow-hidden"
    >
      <div className="galaxy-bg" />
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-12 space-y-4">
          <span className="inline-block text-[10px] font-black uppercase tracking-[0.3em] text-[#F2F2D8] bg-[#37090B] border border-[#F2F2D8]/10 px-3 py-1 rounded-full">
            History
          </span>
          <h1 className="text-5xl font-black text-[#F2F2D8] tracking-tight">
            Order <span className="text-gradient">Timeline</span>
          </h1>
        </div>

        {dummyOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-6 rounded-[48px] border-2 border-dashed border-[#F2F2D8]/10 bg-[#37090B]/20 backdrop-blur-md">
            <div className="h-24 w-24 rounded-full bg-[#37090B]/40 flex items-center justify-center text-[#F2F2D8]/20">
              <ShoppingBag size={40} />
            </div>
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-black text-[#F2F2D8]">No orders yet</h3>
              <p className="text-[#F2F2D8]/40 font-medium">Your purchase history will appear here once you place an order.</p>
            </div>
            <Link to="/books" className="btn-primary px-8">Start Shopping</Link>
          </div>
        ) : (
          <div className="space-y-6">
            {dummyOrders.map((order, idx) => {
              const status = statusConfig[order.status];
              const StatusIcon = status.icon;
              
              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="group cosmic-card p-6 lg:p-8"
                >
                  <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
                    {/* Order Meta */}
                    <div className="flex items-center gap-6 flex-1">
                      <div className="h-20 w-16 rounded-2xl overflow-hidden shadow-md flex-shrink-0 border border-[#F2F2D8]/10">
                        <img src={order.image} className="h-full w-full object-cover" alt="" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <p className="text-sm font-black text-[#F2F2D8]">Order #{order.id}</p>
                          <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg flex items-center gap-1.5 bg-[#37090B]/60 text-[#F2F2D8]`}>
                            <StatusIcon size={12} strokeWidth={3} />
                            {order.status}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-[#F2F2D8]/40">Placed on {order.date}</p>
                        <p className="text-xs font-black text-[#F2F2D8] mt-2">{order.items} items included</p>
                      </div>
                    </div>

                    <div className="h-px w-full bg-[#F2F2D8]/5 lg:h-12 lg:w-px" />

                    {/* Order Stats */}
                    <div className="flex items-center justify-between gap-12 lg:justify-end">
                      <div className="text-right">
                        <p className="text-[10px] font-black text-[#F2F2D8]/40 uppercase tracking-widest mb-1">Total Paid</p>
                        <p className="text-2xl font-black text-[#F2F2D8]">Rs. {order.total}</p>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <button className="btn-secondary h-12 px-6 text-xs gap-2 hover:bg-[#F2F2D8]/10 hover:text-[#F2F2D8]">
                          Order Details
                          <ChevronRight size={14} />
                        </button>
                        <button className="h-12 w-12 flex items-center justify-center rounded-2xl bg-[#37090B]/40 text-[#F2F2D8]/40 hover:text-[#F2F2D8] transition-all border border-[#F2F2D8]/10">
                          <ExternalLink size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Support Section */}
        <div className="mt-16 p-8 rounded-[40px] bg-[#37090B]/40 border border-[#F2F2D8]/10 text-[#F2F2D8] flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative backdrop-blur-md">
          <div className="absolute top-0 left-0 w-64 h-64 bg-[#F2F2D8]/5 rounded-full blur-[80px] -translate-x-1/2 -translate-y-1/2" />
          
          <div className="relative z-10 space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-black tracking-tight neon-glow-primary">Need help with an order?</h3>
            <p className="text-[#F2F2D8]/40 font-medium">Our support team is available 24/7 to assist you.</p>
          </div>
          
          <Link to="/contact" className="relative z-10 btn-secondary bg-[#F2F2D8] text-[#37090B] border-none px-8 h-14 group hover:bg-[#F2F2D8]/90">
            Contact Support
            <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.main>
  );
}
