import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Star, ShieldCheck, Heart, Sparkles, Zap } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Heart,
      title: "Reader First",
      desc: "Every feature is designed with the bibliophile in mind, ensuring a seamless journey from discovery to delivery.",
      color: "text-rose-600",
      bg: "bg-rose-50"
    },
    {
      icon: Star,
      title: "Premium Curation",
      desc: "We don't just sell books; we handpick masterpieces that have the power to transform perspectives and lives.",
      color: "text-amber-600",
      bg: "bg-amber-50"
    },
    {
      icon: ShieldCheck,
      title: "Uncompromising Trust",
      desc: "Your data and transactions are protected by enterprise-grade security, so you can shop with complete peace of mind.",
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    }
  ];

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-[#1a0405] py-12 lg:py-24 relative overflow-hidden"
    >
      <div className="galaxy-bg" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Hero Section */}
        <div className="grid gap-16 lg:grid-cols-2 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 rounded-2xl bg-[#37090B]/40 border border-[#F2F2D8]/10 px-4 py-2 text-xs font-black uppercase tracking-widest text-[#F2F2D8]">
              <Sparkles size={14} />
              Our Story
            </div>
            <h1 className="text-6xl lg:text-7xl font-black text-[#F2F2D8] tracking-tight leading-[1.1] neon-glow-primary">
              Redefining the <span className="neon-glow-secondary bg-gradient-to-r from-[#FF4ECD] via-[#FFD700] to-[#00E5FF] bg-clip-text text-transparent animate-pulse-slow">Modern</span> Bookstore.
            </h1>
            <p className="text-xl text-[#F2F2D8]/40 font-medium leading-relaxed max-w-xl">
              BookVerse is more than just a platform; it's a sanctuary for the curious mind. We've combined cutting-edge technology with a passion for literature to create a shopping experience as inspiring as the books themselves.
            </p>
            <div className="flex items-center gap-8 pt-4">
              <div>
                <p className="text-4xl font-black text-[#F2F2D8]">2024</p>
                <p className="text-xs font-black text-[#F2F2D8]/40 uppercase tracking-widest mt-1">Established</p>
              </div>
              <div className="h-12 w-px bg-[#F2F2D8]/10" />
              <div>
                <p className="text-4xl font-black text-[#F2F2D8]">50k+</p>
                <p className="text-xs font-black text-[#F2F2D8]/40 uppercase tracking-widest mt-1">Curated Titles</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="aspect-square rounded-[64px] overflow-hidden shadow-2xl relative z-10 border border-[#F2F2D8]/10">
              <img
                src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1200"
                alt="Library"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#37090B]/40 rounded-full blur-[100px] -z-10" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-[#F2F2D8]/5 rounded-full blur-[100px] -z-10" />

            {/* Floating Achievement Card */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-6 cosmic-card p-6 z-20"
            >
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-[#37090B] border border-[#F2F2D8]/10 flex items-center justify-center text-[#F2F2D8]">
                  <Zap size={24} />
                </div>
                <div>
                  <p className="text-sm font-black text-[#F2F2D8]">Fast Delivery</p>
                  <p className="text-xs text-[#F2F2D8]/40 font-bold">Global Shipping</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Values Grid */}
        <div className="mb-32">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl font-black text-[#F2F2D8] tracking-tight neon-glow-primary">What Drives Us</h2>
            <p className="text-lg text-[#F2F2D8]/40 font-medium">Built on a foundation of excellence and a deep love for the written word.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {values.map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="cosmic-card p-10 group"
              >
                <div className={`h-16 w-16 rounded-3xl bg-[#37090B]/60 text-[#F2F2D8] border border-[#F2F2D8]/10 flex items-center justify-center mb-8 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                  <value.icon size={32} strokeWidth={2.5} />
                </div>
                <h3 className="text-2xl font-black text-[#F2F2D8] mb-4">{value.title}</h3>
                <p className="text-[#F2F2D8]/40 font-medium leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-[64px] bg-[#37090B]/40 border border-[#F2F2D8]/10 p-12 lg:p-24 text-center backdrop-blur-md"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#F2F2D8]/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl lg:text-6xl font-black text-[#F2F2D8] leading-tight neon-glow-primary">
              Empowering the next generation of readers.
            </h2>
            <p className="text-xl text-[#F2F2D8]/40 font-medium leading-relaxed">
              Whether you're a developer seeking technical mastery, an entrepreneur building an empire, or a dreamer exploring new worlds, we have the perfect companion for your journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <button className="btn-primary h-16 px-12 text-lg">Browse Collection</button>
              <button className="btn-secondary h-16 px-12 text-lg bg-transparent border-[#F2F2D8]/20 text-[#F2F2D8] hover:bg-[#F2F2D8]/5">Contact Us</button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.main>
  );
}
