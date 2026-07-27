import React from "react";
import { Link } from "react-router-dom";
import { 
  BookOpen, 
  Facebook, 
  Twitter, 
  Instagram, 
  Github, 
  Mail, 
  MapPin, 
  Phone,
  ShieldCheck,
  ArrowRight
} from "lucide-react";

const footerLinks = [
  {
    title: "Catalog",
    links: [
      { label: "All Books", to: "/books" },
      { label: "Best Sellers", to: "/books" },
      { label: "New Arrivals", to: "/books" },
      { label: "Special Offers", to: "/books" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our Story", to: "/about" },
      { label: "Meet the Team", to: "/team" },
      { label: "Careers", to: "/team" },
      { label: "Contact Us", to: "/contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", to: "/contact" },
      { label: "Shipping Info", to: "/about" },
      { label: "Returns", to: "/about" },
      { label: "Track Order", to: "/orders" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#1a0405] text-[#F2F2D8] py-12 overflow-hidden relative border-t border-[#F2F2D8]/5">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#37090B]/40 rounded-full blur-[120px] -translate-y-1/2 -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.5fr] items-start">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3 text-2xl font-black tracking-tighter group">
              <div className="btn-cosmic p-2 rounded-xl transition-transform duration-500 group-hover:rotate-12">
                <BookOpen size={20} strokeWidth={2.5} />
              </div>
              <span className="neon-glow-primary text-[#F2F2D8]">
                BookVerse
              </span>
            </Link>
            <p className="text-[#F2F2D8]/40 text-sm font-bold leading-relaxed max-w-[240px]">
              Explore the <span className="text-[#F2F2D8]/80">Digital Archive</span>. Your premier destination for curated literature across the galaxy.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {[Facebook, Twitter, Instagram, Github].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="h-10 w-10 flex items-center justify-center rounded-xl bg-[#37090B]/40 border border-[#F2F2D8]/10 text-[#F2F2D8]/40 transition-all hover:bg-[#37090B] hover:text-[#F2F2D8] hover:-translate-y-1"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {footerLinks.map((column) => (
            <div key={column.title} className="space-y-3">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400">
                {column.title}
              </h4>
              <ul className="space-y-1.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-slate-400 text-xs font-bold transition-all hover:text-cream"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter/Contact Column */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400">
              Stay Connected
            </h4>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Newsletter" 
                className="w-full h-10 bg-cream/5 border border-cream/10 rounded-xl px-4 text-[11px] font-bold text-cream placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
              />
              <button className="absolute right-1 top-1 h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center hover:bg-indigo-700 transition-colors">
                <ArrowRight size={14} />
              </button>
            </div>
            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-bold">
                <MapPin size={14} className="text-indigo-600" />
                NY, 10001
              </div>
              <div className="flex items-center gap-2 text-slate-400 text-xs font-bold">
                <Mail size={14} className="text-indigo-600" />
                hello@bookverse.com
              </div>
            </div>
          </div>
        </div>

        <div className="h-px bg-cream/5 my-8" />

        <div className="flex flex-col gap-4 sm:flex-row justify-between items-center">
          <div className="flex items-center gap-4">
            <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
              &copy; {new Date().getFullYear()} BookVerse Studio.
            </p>
            <div className="h-3 w-px bg-cream/10 hidden sm:block" />
            <div className="flex items-center gap-2 text-slate-600 text-[10px] font-black uppercase tracking-widest">
              <ShieldCheck size={12} className="text-emerald-500/50" />
              Secure System
            </div>
          </div>
          
          <div className="flex items-center gap-6 text-[10px] font-black text-slate-600 uppercase tracking-widest">
            <Link to="/about" className="hover:text-indigo-400 transition-colors">Privacy</Link>
            <Link to="/about" className="hover:text-indigo-400 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
