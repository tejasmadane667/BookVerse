import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Send,
  MessageSquare,
  HelpCircle,
  Globe,
  User,
  FileQuestion,
  Sparkles,
  ArrowRight
} from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Headquarters",
    description: "123 Bibliophile Way, NY 10001",
    color: "text-blue-600",
    bg: "bg-blue-50"
  },
  {
    icon: Mail,
    title: "Email Support",
    description: "support@bookverse.com",
    color: "text-indigo-600",
    bg: "bg-indigo-50"
  },
  {
    icon: Phone,
    title: "Phone",
    description: "+1 (555) BOOK-VERSE",
    color: "text-emerald-600",
    bg: "bg-emerald-50"
  },
  {
    icon: Clock,
    title: "Business Hours",
    description: "Mon - Fri, 9AM - 7PM EST",
    color: "text-amber-600",
    bg: "bg-amber-50"
  },
];

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate a professional API interaction
    await new Promise(resolve => setTimeout(resolve, 1800));
    console.log("Contact Form Submitted:", formData);
    setIsSubmitted(true);
    setLoading(false);
    setFormData({ name: "", email: "", subject: "General Inquiry", message: "" });
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-[#1a0405] py-12 lg:py-24 relative overflow-hidden"
    >
      {/* Galaxy Background */}
      <div className="galaxy-bg opacity-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid gap-16 lg:grid-cols-[1fr_550px] items-start">

          {/* Left: Content & Visual Cards */}
          <div className="space-y-12">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#37090B]/40 border border-[#F2F2D8]/10 px-4 py-2 text-xs font-black uppercase tracking-widest text-[#F2F2D8]"
              >
                <Globe size={14} />
                Global Presence
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="text-6xl lg:text-7xl font-black text-[#F2F2D8] tracking-tight leading-[1.1] neon-glow-primary"
              >
                Let's Start a <span className="neon-glow-secondary bg-gradient-to-r from-[#FF4ECD] via-[#FFD700] to-[#00E5FF] bg-clip-text text-transparent animate-pulse-slow">Conversation</span>.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-[#F2F2D8]/60 font-medium leading-relaxed max-w-xl"
              >
                Have a question about a rare edition, or need help with a complex order? Our team of dedicated bibliophiles is here to help you every step of the way.
              </motion.p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {contactInfo.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                  className="group cosmic-card p-8 group hover:-translate-y-1 transition-all duration-500"
                >
                  <div className={`h-14 w-14 rounded-2xl bg-[#37090B]/60 text-[#F2F2D8] border border-[#F2F2D8]/10 flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:neon-glow-secondary`}>
                    <item.icon size={24} strokeWidth={2.5} />
                  </div>
                  <h3 className="text-lg font-black text-[#F2F2D8] mb-2">{item.title}</h3>
                  <p className="text-[#F2F2D8]/40 font-bold text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>

            {/* Quick Trust Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="cosmic-card p-8 flex flex-wrap gap-8 items-center"
            >
              <div className="flex items-center gap-3 group cursor-pointer">
                <div className="h-10 w-10 rounded-xl bg-[#37090B]/40 border border-[#F2F2D8]/10 flex items-center justify-center text-[#F2F2D8]/40 group-hover:bg-[#37090B]/60 group-hover:text-[#F2F2D8] transition-all">
                  <HelpCircle size={20} />
                </div>
                <span className="text-sm font-black text-[#F2F2D8]/60 group-hover:text-[#F2F2D8] transition-all">Help Center</span>
              </div>
              <div className="flex items-center gap-3 group cursor-pointer">
                <div className="h-10 w-10 rounded-xl bg-[#37090B]/40 border border-[#F2F2D8]/10 flex items-center justify-center text-[#F2F2D8]/40 group-hover:bg-[#37090B]/60 group-hover:text-[#F2F2D8] transition-all">
                  <MessageSquare size={20} />
                </div>
                <span className="text-sm font-black text-[#F2F2D8]/60 group-hover:text-[#F2F2D8] transition-all">Live Chat</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Premium Contact Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            {/* Background Glow Decorations */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-[#37090B]/20 rounded-full blur-[100px] -z-10 animate-pulse-slow" />
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-[#F2F2D8]/5 rounded-full blur-[100px] -z-10 animate-pulse-slow" />

            <div className="cosmic-card p-10 md:p-14 relative overflow-hidden">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="py-16 text-center space-y-8"
                  >
                    <div className="relative inline-block">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", damping: 12, stiffness: 200 }}
                        className="h-28 w-28 rounded-full bg-[#37090B]/60 text-[#F2F2D8] flex items-center justify-center mx-auto border border-[#F2F2D8]/10"
                      >
                        <Send size={48} strokeWidth={1.5} />
                      </motion.div>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        className="absolute -inset-4 border-2 border-dashed border-[#F2F2D8]/20 rounded-full"
                      />
                    </div>

                    <div className="space-y-3">
                      <h2 className="text-4xl font-black text-[#F2F2D8] tracking-tight">Message Received</h2>
                      <p className="text-[#F2F2D8]/40 font-bold max-w-xs mx-auto leading-relaxed">
                        Our team has been notified. Expect a detailed response within <span className="text-[#F2F2D8]/80">2-4 business hours</span>.
                      </p>
                    </div>

                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="btn-secondary px-10 h-16 text-base group"
                    >
                      Send Another Inquiry
                      <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
                    </button>
                  </motion.div>
                ) : (
                  <div className="space-y-12 relative z-10">
                    <div className="space-y-3">
                      <div className="inline-flex items-center gap-2 rounded-xl bg-[#37090B]/60 border border-[#F2F2D8]/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-[#F2F2D8]">
                        <Sparkles size={12} />
                        Get in touch
                      </div>
                      <h2 className="text-4xl font-black text-[#F2F2D8] tracking-tight">Send a Message</h2>
                      <p className="text-[#F2F2D8]/30 font-bold uppercase tracking-[0.2em] text-[10px]">Reach out to our specialist team</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                      <div className="grid gap-8">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase tracking-widest text-[#F2F2D8]/30 ml-1">Full Name</label>
                          <div className="relative group">
                            <User className="absolute left-6 top-1/2 -translate-y-1/2 text-[#F2F2D8]/30 group-focus-within:text-[#F2F2D8] transition-colors" size={20} />
                            <input
                              required
                              className="input-field pl-16 h-16"
                              placeholder="Your Name"
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase tracking-widest text-[#F2F2D8]/30 ml-1">Email Address</label>
                          <div className="relative group">
                            <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-[#F2F2D8]/30 group-focus-within:text-[#F2F2D8] transition-colors" size={20} />
                            <input
                              required
                              type="email"
                              className="input-field pl-16 h-16"
                              placeholder="name@example.com"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase tracking-widest text-[#F2F2D8]/30 ml-1">Inquiry Subject</label>
                          <div className="relative group">
                            <FileQuestion className="absolute left-6 top-1/2 -translate-y-1/2 text-[#F2F2D8]/30 group-focus-within:text-[#F2F2D8] transition-colors" size={20} />
                            <select
                              className="input-field appearance-none pl-16 h-16 font-bold text-[#F2F2D8]"
                              value={formData.subject}
                              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                            >
                              <option className="bg-[#37090B]">General Inquiry</option>
                              <option className="bg-[#37090B]">Order Support</option>
                              <option className="bg-[#37090B]">Rare Editions</option>
                              <option className="bg-[#37090B]">Bulk Orders</option>
                            </select>
                            <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-[#F2F2D8]/30 group-focus-within:text-[#F2F2D8] transition-colors">
                              <ArrowRight size={18} className="rotate-90" />
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase tracking-widest text-[#F2F2D8]/30 ml-1">Your Message</label>
                          <textarea
                            required
                            rows="4"
                            className="input-field resize-none p-6 text-sm font-bold text-[#F2F2D8]"
                            placeholder="How can our bibliophiles assist you today?"
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          />
                        </div>
                      </div>

                      <button disabled={loading} className="btn-cosmic w-full h-18 text-lg group">
                        {loading ? (
                          <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#F2F2D8] border-t-transparent" />
                        ) : (
                          <>
                            Dispatch Message
                            <Send size={20} className="ml-2 transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
                          </>
                        )}
                      </button>
                    </form>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.main>
  );
}
