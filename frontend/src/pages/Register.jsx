import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { motion } from "framer-motion";
import { User, Mail, Lock, ShieldCheck, ArrowRight, BookOpen, Chrome, Github, X } from "lucide-react";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    if (!name || !email || !password || !confirmPassword) {
      setError("Please complete all fields.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    register(name, email);
    navigate("/");
    setLoading(false);
  };

  return (
    <main className="min-h-screen relative flex items-center justify-center overflow-hidden bg-[#1a0405] py-20 px-6">
      {/* Galaxy Background and Particles */}
      <div className="galaxy-bg" />
      {[...Array(12)].map((_, i) => (
        <div 
          key={i}
          className="floating-particle"
          style={{
            "--top": `${Math.random() * 100}%`,
            "--left": `${Math.random() * 100}%`,
            "--size": `${Math.random() * 2 + 1}px`,
            "--duration": `${Math.random() * 9 + 6}s`
          }}
        />
      ))}

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-[580px] relative z-10"
      >
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-3 mb-6 group">
            <div className="btn-cosmic p-2 rounded-2xl text-[#F2F2D8] shadow-lg group-hover:rotate-12 transition-transform duration-500">
              <BookOpen size={24} strokeWidth={2.5} />
            </div>
            <span className="text-3xl font-black tracking-tighter text-[#F2F2D8] neon-glow-primary">BookVerse</span>
          </Link>
          <h1 className="text-4xl font-black text-[#F2F2D8] tracking-tighter mb-3 neon-glow-secondary">Create Identity</h1>
          <p className="text-[#F2F2D8]/40 font-bold text-sm">Join the <span className="text-[#F2F2D8]/60 uppercase tracking-widest text-[10px]">Universal Archive</span></p>
        </div>

        <div className="cosmic-card p-8 md:p-10">
          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mb-8 rounded-2xl bg-rose-500/10 backdrop-blur-md border border-rose-500/20 p-4 text-rose-400 text-sm font-bold flex items-center gap-3"
            >
              <div className="h-6 w-6 rounded-lg bg-rose-500/20 flex items-center justify-center flex-shrink-0">
                <X size={14} strokeWidth={3} />
              </div>
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-[0.2em] text-[#F2F2D8]/40 ml-1">Entity Name</label>
                <div className="relative group">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 text-[#F2F2D8]/30 group-focus-within:text-[#F2F2D8] transition-colors" size={20} />
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Identity"
                    className="w-full rounded-2xl border border-[#F2F2D8]/10 bg-[#37090B]/40 px-5 py-4 pl-14 text-sm font-bold text-[#F2F2D8] transition-all focus:bg-[#37090B]/60 focus:ring-2 focus:ring-[#F2F2D8]/10 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-[0.2em] text-[#F2F2D8]/40 ml-1">Archive Address</label>
                <div className="relative group">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-[#F2F2D8]/30 group-focus-within:text-[#F2F2D8] transition-colors" size={20} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@galaxy.com"
                    className="w-full rounded-2xl border border-[#F2F2D8]/10 bg-[#37090B]/40 px-5 py-4 pl-14 text-sm font-bold text-[#F2F2D8] transition-all focus:bg-[#37090B]/60 focus:ring-2 focus:ring-[#F2F2D8]/10 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-[0.2em] text-[#F2F2D8]/40 ml-1">Access Key</label>
                <div className="relative group">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-[#F2F2D8]/30 group-focus-within:text-[#F2F2D8] transition-colors" size={20} />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-2xl border border-[#F2F2D8]/10 bg-[#37090B]/40 px-5 py-4 pl-14 text-sm font-bold text-[#F2F2D8] transition-all focus:bg-[#37090B]/60 focus:ring-2 focus:ring-[#F2F2D8]/10 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-[0.2em] text-[#F2F2D8]/40 ml-1">Confirm Key</label>
                <div className="relative group">
                  <ShieldCheck className="absolute left-5 top-1/2 -translate-y-1/2 text-[#F2F2D8]/30 group-focus-within:text-[#F2F2D8] transition-colors" size={20} />
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-2xl border border-[#F2F2D8]/10 bg-[#37090B]/40 px-5 py-4 pl-14 text-sm font-bold text-[#F2F2D8] transition-all focus:bg-[#37090B]/60 focus:ring-2 focus:ring-[#F2F2D8]/10 outline-none"
                  />
                </div>
              </div>
            </div>

            <button
              disabled={loading}
              type="submit"
              className="btn-cosmic w-full h-16 text-lg mt-4"
            >
              {loading ? (
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#F2F2D8] border-t-transparent" />
              ) : (
                <>
                  Initialize Record
                  <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>

          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#F2F2D8]/10"></div>
            </div>
            <div className="relative flex justify-center text-xs font-black uppercase tracking-widest">
              <span className="bg-[#1a0405] px-4 text-[#F2F2D8]/40">Sign up with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="btn-secondary h-14 gap-3">
              <Chrome size={20} />
              Google
            </button>
            <button className="btn-secondary h-14 gap-3">
              <Github size={20} />
              Github
            </button>
          </div>
        </div>

        <p className="text-center mt-10 text-slate-500 font-bold">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600 hover:text-indigo-700 font-black">
            Sign in here
          </Link>
        </p>
      </motion.div>
    </main>
  );
}
