import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Star, ArrowRight } from "lucide-react";
import { sampleBooks } from "../data/books.js";
import { useCart } from "../context/CartContext.jsx";

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(
    sampleBooks.find((item) => item.id === id) || sampleBooks[0],
  );

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/books/${id}`);
        if (response.ok) {
          const data = await response.json();
          if (data && data._id) {
            setBook({ ...data, id: data._id });
          }
        }
      } catch (error) {
        console.error("Error fetching book details:", error);
      }
    };
    fetchBook();
  }, [id]);

  const { addToCart } = useCart();

  return (
    <main className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-start">
          <div className="rounded-[32px] overflow-hidden shadow-2xl bg-white">
            <img
              src={book.img}
              alt={book.title}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="space-y-6 rounded-[32px] bg-white p-8 shadow-2xl">
            <p className="text-sm uppercase tracking-[0.3em] text-indigo-600">
              {book.category}
            </p>
            <h1 className="text-5xl font-extrabold text-slate-900">
              {book.title}
            </h1>
            <p className="text-xl text-slate-500">by {book.author}</p>
            <div className="flex flex-wrap items-center gap-4 text-slate-600">
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm">
                <Star fill="currentColor" /> {book.rating}
              </span>
              <span className="rounded-full bg-slate-100 px-4 py-2 text-sm">
                {book.category}
              </span>
            </div>
            <div className="rounded-3xl bg-slate-50 p-6">
              <p className="text-slate-500">Price</p>
              <p className="mt-2 text-4xl font-bold text-slate-900">
                Rs. {book.price}
              </p>
            </div>
            <div className="space-y-4 text-slate-600">
              <p>{book.description}</p>
              <p>
                Discover the best reads from top authors, with fast delivery and
                an easy checkout experience.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                onClick={() => addToCart(book)}
                className="inline-flex items-center justify-center rounded-3xl bg-indigo-600 px-8 py-4 text-white font-semibold shadow-lg transition hover:bg-indigo-700"
              >
                Add to Cart
              </button>
              <Link
                to="/checkout"
                className="inline-flex items-center justify-center rounded-3xl border border-slate-200 px-8 py-4 text-slate-900 font-semibold hover:bg-slate-100"
              >
                Buy Now
                <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
