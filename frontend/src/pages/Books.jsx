import React, { useEffect, useMemo, useState } from "react";
import { sampleBooks } from "../data/books.js";
import BookCard from "../components/BookCard.jsx";

export default function Books() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [dbBooks, setDbBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/books");
        if (response.ok) {
          const data = await response.json();
          if (data && data.length > 0) {
            setDbBooks(data.map((b) => ({ ...b, id: b._id || b.id })));
          }
        }
      } catch (error) {
        console.error("Error fetching books:", error);
      }
    };
    fetchBooks();
  }, []);

  const allBooks = dbBooks.length > 0 ? dbBooks : sampleBooks;

  const categories = ["All", ...new Set(allBooks.map((book) => book.category))];

  const books = useMemo(
    () =>
      allBooks.filter(
        (book) =>
          (category === "All" || book.category === category) &&
          `${book.title} ${book.author}`
            .toLowerCase()
            .includes(search.toLowerCase()),
      ),
    [allBooks, search, category],
  );

  return (
    <main className="min-h-screen max-w-7xl mx-auto px-4 py-12">
      <div className="mb-10 flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-indigo-600">
            Book store
          </p>
          <h1 className="mt-3 text-5xl font-extrabold">
            Find your next favorite read
          </h1>
          <p className="mt-4 text-slate-500 max-w-2xl">
            Browse the full collection, filter by category, and add the best
            books to your cart.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-[minmax(200px,320px)_auto]">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search books or authors..."
            className="w-full rounded-3xl border border-slate-200 bg-white p-4 shadow-sm focus:border-indigo-300 focus:outline-none"
          />
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${category === cat
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-indigo-50"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {books.length ? (
          books.map((book) => <BookCard key={book.id} book={book} />)
        ) : (
          <div className="col-span-full rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
            No books found. Try another search or category.
          </div>
        )}
      </div>
    </main>
  );
}
