import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Truck, ShieldCheck, Headphones, ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { sampleBooks } from "../data/books.js";
import BookCard from "../components/BookCard.jsx";

const highlights = [
  {
    icon: Truck,
    title: "Fast Delivery",
    text: "Quick dispatch on every order.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment",
    text: "Safe checkout experience every time.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    text: "Help whenever you need it.",
  },
];

export default function Home() {
  const [books, setBooks] = useState(sampleBooks);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/books");
        if (response.ok) {
          const data = await response.json();
          if (data && data.length > 0) {
            // Map _id to id for consistency with sampleBooks
            const formattedBooks = data.map((b) => ({
              ...b,
              id: b._id || b.id,
            }));
            setBooks(formattedBooks);
          }
        }
      } catch (error) {
        console.error("Error fetching books:", error);
      }
    };
    fetchBooks();
  }, []);

  return (
    <main className="min-h-screen bg-[#020617] relative overflow-hidden">
      {/* Galaxy Background and Particles */}
      <div className="galaxy-bg" />
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="floating-particle"
          style={{
            "--top": `${Math.random() * 100}%`,
            "--left": `${Math.random() * 100}%`,
            "--size": `${Math.random() * 4 + 1}px`,
            "--duration": `${Math.random() * 10 + 10}s`
          }}
        />
      ))}

      <section className="relative pt-24 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid gap-16 lg:grid-cols-[1.2fr_0.8fr] items-center relative z-10">
          <div className="space-y-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-3 rounded-full bg-[#37090B]/40 border border-[#F2F2D8]/10 px-6 py-2.5 text-xs font-black uppercase tracking-[0.4em] text-[#F2F2D8] backdrop-blur-xl shadow-[0_0_20px_rgba(55,9,11,0.2)]"
            >
              <Sparkles size={14} className="animate-pulse" />
              Cosmic Library Experience
            </motion.div>

            <div className="space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-6xl sm:text-8xl font-black leading-none text-[#F2F2D8] tracking-tighter"
              >
                Journey Through <span className="neon-glow-secondary bg-gradient-to-r from-[#FF4ECD] via-[#FFD700] to-[#00E5FF] bg-clip-text text-transparent animate-pulse-slow">Infinity</span>.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="max-w-2xl text-xl text-[#F2F2D8]/60 font-medium leading-relaxed"
              >
                Explore a vast galaxy of literature within our high-fidelity cosmic interface.
                Discover masterpieces floating in the digital void.
              </motion.p>
            </div>

            <div className="flex flex-col gap-5 sm:flex-row">
              <Link to="/books" className="btn-cosmic group">
                Explore The Void
                <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-2" />
              </Link>
              <Link to="/login" className="flex items-center justify-center rounded-2xl border border-[#F2F2D8]/10 bg-[#37090B]/20 px-8 py-4 text-sm font-black uppercase tracking-[0.2em] text-[#F2F2D8] hover:bg-[#37090B]/40 transition-all backdrop-blur-md">
                Enter Portal
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-3 pt-4">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + idx * 0.1 }}
                    className="cosmic-card p-6 group"
                  >
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#37090B]/50 text-[#F2F2D8] border border-[#F2F2D8]/10 group-hover:scale-110 transition-transform">
                      <Icon size={24} />
                    </div>
                    <h3 className="mt-4 text-lg font-black text-[#F2F2D8] uppercase tracking-wider">{item.title}</h3>
                    <p className="mt-2 text-[#F2F2D8]/40 text-sm font-bold leading-relaxed">{item.text}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 book-3d-container">
            {books.slice(0, 4).map((book, idx) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + idx * 0.1 }}
                className="book-3d"
              >
                <div className="cosmic-card p-2 group overflow-hidden">
                  <div className="relative aspect-[3/4] rounded-[32px] overflow-hidden">
                    <img
                      src={book.img}
                      alt={book.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#37090B] via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-[10px] font-black uppercase tracking-widest text-[#F2F2D8]/60 mb-1">{book.category}</p>
                      <h2 className="text-sm font-black text-[#F2F2D8] line-clamp-1 group-hover:neon-glow-secondary transition-all">{book.title}</h2>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="mb-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-4">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#F2F2D8]/40">Pulsing Signals</span>
            <h2 className="text-5xl font-black text-[#F2F2D8] tracking-tighter neon-glow-primary">Trending Artifacts</h2>
          </div>
          <Link to="/books" className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-[#F2F2D8] hover:text-[#F2F2D8]/80 transition-colors">
            View All Records
            <ArrowRight size={18} />
          </Link>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {books.slice(0, 4).map((book) => (
            <div key={book.id} className="book-3d-container">
              <div className="book-3d">
                <BookCard book={book} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
