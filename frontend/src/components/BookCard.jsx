import React from "react";
import { Link } from "react-router-dom";
import { Star, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";

export default function BookCard({ book }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-3xl shadow hover:shadow-xl transition overflow-hidden group">
      <Link to={`/books/${book.id}`}>
        <img
          src={book.img}
          alt={book.title}
          loading="lazy"
          className="h-64 w-full object-cover group-hover:scale-105 transition duration-500"
        />
      </Link>
      <div className="p-5">
        <p className="text-sm text-indigo-600 font-semibold">{book.category}</p>
        <h3 className="text-xl font-bold line-clamp-2">{book.title}</h3>
        <p className="text-slate-500">by {book.author}</p>
        <div className="flex justify-between items-center my-3">
          <span className="font-extrabold text-2xl">Rs. {book.price}</span>
          <span className="flex items-center gap-1 text-amber-500">
            <Star size={18} fill="currentColor" />
            {book.rating}
          </span>
        </div>
        <button
          onClick={() => addToCart(book)}
          className="w-full flex justify-center gap-2 bg-slate-900 text-white py-3 rounded-2xl hover:bg-indigo-700"
        >
          <ShoppingCart />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
