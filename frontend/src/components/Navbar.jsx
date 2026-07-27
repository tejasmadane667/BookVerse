import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, BookOpen, User, LogOut, Menu, X, Sparkles } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/books", label: "Books" },
  { to: "/about", label: "About" },
  { to: "/team", label: "Team" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { count } = useCart();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#37090B]/80 backdrop-blur-xl border-b border-[#F2F2D8]/5 shadow-2xl shadow-[#37090B]/20">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-3 text-2xl font-black tracking-tighter text-[#F2F2D8] group"
        >
          <div className="btn-cosmic p-2 rounded-xl group-hover:rotate-12 transition-transform duration-500">
            <BookOpen size={24} strokeWidth={2.5} />
          </div>
          <span className="neon-glow-primary">BookVerse</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-black uppercase tracking-[0.2em] transition-all duration-300 ${
                  isActive
                    ? "text-[#F2F2D8] neon-glow-secondary"
                    : "text-[#F2F2D8]/40 hover:text-[#F2F2D8]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          {user?.role === "admin" && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `text-sm font-black uppercase tracking-[0.2em] transition-all duration-300 ${
                  isActive
                    ? "text-[#F2F2D8] neon-glow-secondary"
                    : "text-[#F2F2D8]/40 hover:text-[#F2F2D8]"
                }`
              }
            >
              Admin
            </NavLink>
          )}
        </nav>
        <div className="flex items-center gap-5">
          <Link
            to="/cart"
            className="relative inline-flex items-center justify-center rounded-2xl bg-[#37090B]/40 p-2.5 text-[#F2F2D8]/40 hover:text-[#F2F2D8] hover:bg-[#37090B]/60 transition-all border border-[#F2F2D8]/10"
          >
            <ShoppingCart size={20} />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-gradient-to-r from-rose-500 to-orange-500 px-1.5 text-[0.65rem] font-black text-[#F2F2D8] shadow-lg shadow-rose-500/20">
                {count}
              </span>
            )}
          </Link>
          {user ? (
            <button
              onClick={logout}
              className="hidden md:inline-flex items-center gap-2 rounded-2xl bg-[#37090B]/40 px-5 py-2.5 text-xs font-black uppercase tracking-widest text-[#F2F2D8]/40 hover:text-rose-400 hover:bg-rose-500/10 transition-all border border-[#F2F2D8]/10"
            >
              <LogOut size={16} /> Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="hidden md:inline-flex items-center gap-2 rounded-2xl btn-cosmic px-6 py-2.5 text-xs font-black uppercase tracking-widest text-[#F2F2D8] transition-all shadow-[#37090B]/20"
            >
              <User size={16} /> Login
            </Link>
          )}
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#F2F2D8]/10 bg-[#37090B]/40 text-[#F2F2D8]/40 md:hidden"
            aria-label="Toggle navigation"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <div
        className={`${open ? "block" : "hidden"} md:hidden border-t border-[#F2F2D8]/5 bg-[#37090B]/95 backdrop-blur-2xl animate-in slide-in-from-top duration-300`}
      >
        <div className="space-y-4 px-6 py-8">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block text-base font-black uppercase tracking-[0.2em] ${
                  isActive ? "text-[#F2F2D8] neon-glow-secondary" : "text-[#F2F2D8]/40"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          {user?.role === "admin" && (
            <NavLink
              to="/admin"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block text-base font-black uppercase tracking-[0.2em] ${
                  isActive ? "text-[#F2F2D8] neon-glow-secondary" : "text-[#F2F2D8]/40"
                }`
              }
            >
              Admin
            </NavLink>
          )}
          <div className="pt-6 border-t border-[#F2F2D8]/5 flex flex-col gap-4">
            {!user && (
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="btn-cosmic py-4 text-sm"
              >
                Login to Portal
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
