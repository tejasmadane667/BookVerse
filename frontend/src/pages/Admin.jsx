import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { sampleBooks } from "../data/books.js";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Users,
  DollarSign,
  Box,
  PlusCircle,
  X,
  Search,
  Filter,
  Trash2,
  Edit3,
  Image as ImageIcon,
  Tag,
  User as UserIcon,
  CreditCard,
  Hash,
  FileText,
  Sparkles,
} from "lucide-react";

const statsConfig = [
  {
    title: "Inventory",
    icon: Box,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    title: "Total Orders",
    value: 42,
    icon: ShoppingBag,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    title: "Customers",
    value: 176,
    icon: Users,
    color: "text-sky-600",
    bg: "bg-sky-50",
  },
  {
    title: "Net Revenue",
    value: "Rs. 85K",
    icon: DollarSign,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
];

export default function Admin() {
  const { user } = useAuth();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    price: "",
    rating: "4.5",
    img: "",
    description: "",
    stock: "20",
  });
  const [imagePreview, setImagePreview] = useState("");

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/books");
      if (response.ok) {
        const data = await response.json();
        setBooks(data);
      }
    } catch (error) {
      console.error("Error fetching books:", error);
      setBooks(sampleBooks);
    }
  };

  if (!user || user.role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
      setFormData({ ...formData, img: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleAddBook = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const method = editingBook ? "PUT" : "POST";
      const url = editingBook
        ? `http://localhost:5000/api/books/${editingBook._id}`
        : "http://localhost:5000/api/books";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
          rating: parseFloat(formData.rating),
          stock: parseInt(formData.stock),
        }),
      });

      if (response.ok) {
        setShowAddModal(false);
        setEditingBook(null);
        setFormData({
          title: "",
          author: "",
          category: "",
          price: "",
          rating: "4.5",
          img: "",
          description: "",
          stock: "20",
        });
        setImagePreview("");
        fetchBooks();
      }
    } catch (error) {
      console.error("Error saving book:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBook = async (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      try {
        const response = await fetch(`http://localhost:5000/api/books/${id}`, {
          method: "DELETE",
        });
        if (response.ok) {
          fetchBooks();
        }
      } catch (error) {
        console.error("Error deleting book:", error);
      }
    }
  };

  const openEditModal = (book) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      author: book.author,
      category: book.category,
      price: book.price,
      rating: book.rating,
      img: book.img,
      description: book.description,
      stock: book.stock,
    });
    setImagePreview(book.img || "");
    setShowAddModal(true);
  };

  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen relative overflow-hidden py-12 lg:py-20"
    >
      {/* Galaxy Background and Particles */}
      <div className="galaxy-bg" />
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          className="floating-particle"
          style={{
            "--top": `${Math.random() * 100}%`,
            "--left": `${Math.random() * 100}%`,
            "--size": `${Math.random() * 3 + 1}px`,
            "--duration": `${Math.random() * 12 + 8}s`,
          }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header Card */}
        <div className="cosmic-card p-8 md:p-12 mb-10 overflow-hidden relative group">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 -z-10 animate-pulse" />

          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between relative z-10">
            <div className="space-y-4 text-center md:text-left">
              <span className="inline-block text-[10px] font-black uppercase tracking-[0.4em] text-[#F2F2D8] bg-[#37090B]/40 px-4 py-2 rounded-full border border-[#F2F2D8]/10 backdrop-blur-md">
                Cosmic Terminal
              </span>
              <h1 className="text-5xl font-black text-[#F2F2D8] tracking-tighter leading-tight neon-glow-primary">
                Galaxy{" "}
                <span className="neon-glow-secondary bg-gradient-to-r from-[#FF4ECD] via-[#FFD700] to-[#00E5FF] bg-clip-text text-transparent animate-pulse-slow">
                  Inventory
                </span>
              </h1>
              <p className="max-w-xl text-lg text-[#F2F2D8]/60 font-medium mx-auto md:mx-0">
                Commander {user.name}, the universal database is at your
                disposal.
              </p>
            </div>

            <button
              onClick={() => {
                setEditingBook(null);
                setFormData({
                  title: "",
                  author: "",
                  category: "",
                  price: "",
                  rating: "4.5",
                  img: "",
                  description: "",
                  stock: "20",
                });
                setImagePreview("");
                setShowAddModal(true);
              }}
              className="btn-cosmic group h-16 px-10"
            >
              <PlusCircle
                size={20}
                className="mr-2 transition-transform group-hover:rotate-90"
              />
              Manifest New Record
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4 mb-12">
          {statsConfig.map((stat, idx) => {
            const Icon = stat.icon;
            const displayValue =
              stat.title === "Inventory" ? books.length : stat.value;
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="cosmic-card p-8 group"
              >
                <div
                  className={`h-16 w-16 rounded-3xl bg-[#37090B]/50 flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 border border-[#F2F2D8]/10 text-[#F2F2D8]`}
                >
                  <Icon size={28} />
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#F2F2D8]/40 mb-2">
                  {stat.title}
                </p>
                <p className="text-4xl font-black text-[#F2F2D8] tracking-tighter group-hover:neon-glow-secondary transition-all">
                  {displayValue}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Main Content Table */}
        <div className="cosmic-card overflow-hidden">
          <div className="p-8 border-b border-[#F2F2D8]/5 flex flex-col gap-6 md:flex-row md:items-center md:justify-between bg-[#37090B]/20 backdrop-blur-md">
            <h2 className="text-2xl font-black text-[#F2F2D8] uppercase tracking-wider neon-glow-primary">
              Stellar Archive
            </h2>

            <div className="flex flex-wrap gap-4">
              <div className="relative group">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#F2F2D8]/40 group-focus-within:text-[#F2F2D8] transition-colors"
                  size={18}
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Scan archives..."
                  className="h-12 pl-12 pr-6 rounded-2xl bg-[#37090B]/40 border border-[#F2F2D8]/10 text-sm font-bold text-[#F2F2D8] placeholder:text-[#F2F2D8]/20 focus:bg-[#37090B]/60 focus:ring-2 focus:ring-[#F2F2D8]/10 transition-all w-full md:w-64 outline-none"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#37090B]/40">
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-[#F2F2D8]/40">
                    Record Identity
                  </th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-[#F2F2D8]/40">
                    Sector
                  </th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-[#F2F2D8]/40">
                    Value
                  </th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-[#F2F2D8]/40">
                    Units
                  </th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-[#F2F2D8]/40 text-right">
                    Operations
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2F2D8]/5">
                {filteredBooks.map((book) => (
                  <tr
                    key={book._id}
                    className="group hover:bg-[#37090B]/30 transition-colors"
                  >
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="book-3d-container h-16 w-12">
                          <img
                            src={book.img}
                            className="book-3d h-full w-full rounded-lg object-cover shadow-2xl border border-[#F2F2D8]/10"
                            alt=""
                          />
                        </div>
                        <div>
                          <p className="font-black text-[#F2F2D8] text-sm line-clamp-1 group-hover:neon-glow-secondary transition-all">
                            {book.title}
                          </p>
                          <p className="text-xs font-bold text-[#F2F2D8]/40">
                            {book.author}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-[10px] font-black uppercase tracking-widest text-[#F2F2D8] bg-[#37090B]/50 px-2.5 py-1 rounded-lg border border-[#F2F2D8]/10">
                        {book.category}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <p className="font-black text-[#F2F2D8] text-sm">
                        Rs. {book.price}
                      </p>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        <div
                          className={`h-1.5 w-1.5 rounded-full ${book.stock > 10 ? "bg-[#F2F2D8] animate-pulse" : "bg-rose-500 animate-ping"}`}
                        />
                        <p className="font-bold text-[#F2F2D8]/60 text-sm">
                          {book.stock} units
                        </p>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(book)}
                          className="h-10 w-10 flex items-center justify-center rounded-xl bg-[#37090B]/40 text-[#F2F2D8]/40 hover:text-[#F2F2D8] hover:bg-[#37090B]/60 transition-all border border-[#F2F2D8]/10"
                        >
                          <Edit3 size={18} />
                        </button>
                        <button
                          onClick={() => handleDeleteBook(book._id)}
                          className="h-10 w-10 flex items-center justify-center rounded-xl bg-[#37090B]/40 text-[#F2F2D8]/40 hover:text-rose-500 hover:bg-rose-500/10 transition-all border border-[#F2F2D8]/10"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Cosmic Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowAddModal(false);
                setEditingBook(null);
                setImagePreview("");
              }}
              className="absolute inset-0 bg-[#1a0405]/80 backdrop-blur-xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateX: 20 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotateX: -20 }}
              className="relative w-full max-w-xl cosmic-card overflow-hidden"
            >
              <div className="p-8 md:p-12 relative z-10">
                <div className="flex items-center justify-between mb-10">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#F2F2D8]/60">
                      System Command
                    </span>
                    <h2 className="text-3xl font-black text-[#F2F2D8] tracking-tighter neon-glow-primary">
                      {editingBook ? "Sync" : "Initialize"}{" "}
                      <span className="text-[#F2F2D8]/80">Record</span>
                    </h2>
                  </div>
                  <button
                    onClick={() => {
                      setShowAddModal(false);
                      setEditingBook(null);
                      setImagePreview("");
                    }}
                    className="h-12 w-12 flex items-center justify-center rounded-2xl bg-[#37090B]/40 text-[#F2F2D8]/40 hover:text-rose-500 hover:bg-[#37090B]/60 transition-all border border-[#F2F2D8]/10"
                  >
                    <X size={24} />
                  </button>
                </div>

                <form
                  onSubmit={handleAddBook}
                  className="grid gap-6 md:grid-cols-2"
                >
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#F2F2D8]/40 ml-1">
                      Identity
                    </label>
                    <div className="relative group">
                      <FileText
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#F2F2D8]/30 group-focus-within:text-[#F2F2D8] transition-colors"
                        size={18}
                      />
                      <input
                        required
                        value={formData.title}
                        onChange={(e) =>
                          setFormData({ ...formData, title: e.target.value })
                        }
                        className="w-full rounded-2xl border border-[#F2F2D8]/10 bg-[#37090B]/40 px-5 py-4 pl-12 text-sm font-bold text-[#F2F2D8] transition-all focus:bg-[#37090B]/60 focus:ring-2 focus:ring-[#F2F2D8]/10 outline-none"
                        placeholder="The Art of War"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#F2F2D8]/40 ml-1">
                      Originator
                    </label>
                    <div className="relative group">
                      <UserIcon
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#F2F2D8]/30 group-focus-within:text-[#F2F2D8] transition-colors"
                        size={18}
                      />
                      <input
                        required
                        value={formData.author}
                        onChange={(e) =>
                          setFormData({ ...formData, author: e.target.value })
                        }
                        className="w-full rounded-2xl border border-[#F2F2D8]/10 bg-[#37090B]/40 px-5 py-4 pl-12 text-sm font-bold text-[#F2F2D8] transition-all focus:bg-[#37090B]/60 focus:ring-2 focus:ring-[#F2F2D8]/10 outline-none"
                        placeholder="Sun Tzu"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#F2F2D8]/40 ml-1">
                      Sector
                    </label>
                    <div className="relative group">
                      <Tag
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#F2F2D8]/30 group-focus-within:text-[#F2F2D8] transition-colors"
                        size={18}
                      />
                      <input
                        required
                        value={formData.category}
                        onChange={(e) =>
                          setFormData({ ...formData, category: e.target.value })
                        }
                        className="w-full rounded-2xl border border-[#F2F2D8]/10 bg-[#37090B]/40 px-5 py-4 pl-12 text-sm font-bold text-[#F2F2D8] transition-all focus:bg-[#37090B]/60 focus:ring-2 focus:ring-[#F2F2D8]/10 outline-none"
                        placeholder="Philosophy"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#F2F2D8]/40 ml-1">
                      Credits
                    </label>
                    <div className="relative group">
                      <CreditCard
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#F2F2D8]/30 group-focus-within:text-[#F2F2D8] transition-colors"
                        size={18}
                      />
                      <input
                        required
                        type="number"
                        value={formData.price}
                        onChange={(e) =>
                          setFormData({ ...formData, price: e.target.value })
                        }
                        className="w-full rounded-2xl border border-[#F2F2D8]/10 bg-[#37090B]/40 px-5 py-4 pl-12 text-sm font-bold text-[#F2F2D8] transition-all focus:bg-[#37090B]/60 focus:ring-2 focus:ring-[#F2F2D8]/10 outline-none"
                        placeholder="499"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#F2F2D8]/40 ml-1">
                      Preview Image
                    </label>
                    <div className="rounded-3xl border border-[#F2F2D8]/10 bg-[#37090B]/40 p-4">
                      <div className="flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-[#F2F2D8]/40 mb-3">
                        <ImageIcon size={18} />
                        <span>Upload book preview</span>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="w-full rounded-2xl border border-[#F2F2D8]/10 bg-[#1f0810]/80 px-4 py-3 text-sm text-[#F2F2D8] file:mr-4 file:rounded-full file:border-0 file:bg-indigo-600 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-white"
                      />
                      {imagePreview ? (
                        <div className="mt-4">
                          <p className="text-[10px] uppercase tracking-[0.35em] text-[#F2F2D8]/40 mb-2">
                            Preview
                          </p>
                          <img
                            src={imagePreview}
                            alt="Book preview"
                            className="h-36 w-full rounded-3xl object-cover border border-[#F2F2D8]/10 shadow-lg"
                          />
                        </div>
                      ) : (
                        <p className="mt-4 text-sm text-[#F2F2D8]/40">
                          Choose a preview image file to see it here.
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#F2F2D8]/40 ml-1">
                      Data Stream
                    </label>
                    <textarea
                      required
                      rows="3"
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          description: e.target.value,
                        })
                      }
                      className="w-full rounded-2xl border border-[#F2F2D8]/10 bg-[#37090B]/40 px-5 py-4 text-sm font-bold text-[#F2F2D8] transition-all focus:bg-[#37090B]/60 focus:ring-2 focus:ring-[#F2F2D8]/10 outline-none resize-none"
                      placeholder="Initialize data stream description..."
                    />
                  </div>

                  <div className="md:col-span-2 pt-4">
                    <button
                      disabled={loading}
                      type="submit"
                      className="btn-cosmic w-full h-16 text-lg group"
                    >
                      {loading ? (
                        <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#F2F2D8] border-t-transparent" />
                      ) : (
                        <>
                          {editingBook ? "Finalize Sync" : "Commit Record"}
                          <PlusCircle
                            size={22}
                            className="ml-2 transition-transform group-hover:rotate-90"
                          />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.main>
  );
}
