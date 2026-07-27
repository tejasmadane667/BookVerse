import Book from "../models/Book.js";
import { isDbConnected } from "../config/db.js";

// In-memory storage for books
let booksStore = [];
let bookIdCounter = 1;

// Initialize with sample books
const initializeBooks = () => {
  if (booksStore.length === 0) {
    booksStore = [
      {
        _id: "1",
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        category: "Fiction",
        price: 299,
        rating: 4.5,
        img: "https://via.placeholder.com/200",
        description: "A classic novel",
        stock: 20,
      },
      {
        _id: "2",
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        category: "Fiction",
        price: 349,
        rating: 4.8,
        img: "https://via.placeholder.com/200",
        description: "A powerful story",
        stock: 15,
      },
    ];
    bookIdCounter = 3;
  }
};

export const getBooks = async (req, res) => {
  try {
    if (isDbConnected()) {
      res.json(await Book.find());
    } else {
      initializeBooks();
      res.json(booksStore);
    }
  } catch (e) {
    initializeBooks();
    res.json(booksStore);
  }
};

export const getBook = async (req, res) => {
  try {
    if (isDbConnected()) {
      res.json(await Book.findById(req.params.id));
    } else {
      initializeBooks();
      const book = booksStore.find((b) => b._id === req.params.id);
      res.json(book || {});
    }
  } catch (e) {
    initializeBooks();
    const book = booksStore.find((b) => b._id === req.params.id);
    res.json(book || {});
  }
};

export const createBook = async (req, res) => {
  try {
    if (isDbConnected()) {
      res.json(await Book.create(req.body));
    } else {
      initializeBooks();
      const newBook = { ...req.body, _id: String(bookIdCounter++) };
      booksStore.push(newBook);
      res.json(newBook);
    }
  } catch (e) {
    initializeBooks();
    const newBook = { ...req.body, _id: String(bookIdCounter++) };
    booksStore.push(newBook);
    res.json(newBook);
  }
};

export const updateBook = async (req, res) => {
  try {
    if (isDbConnected()) {
      res.json(
        await Book.findByIdAndUpdate(req.params.id, req.body, { new: true }),
      );
    } else {
      initializeBooks();
      const book = booksStore.find((b) => b._id === req.params.id);
      if (book) Object.assign(book, req.body);
      res.json(book || {});
    }
  } catch (e) {
    initializeBooks();
    const book = booksStore.find((b) => b._id === req.params.id);
    if (book) Object.assign(book, req.body);
    res.json(book || {});
  }
};

export const deleteBook = async (req, res) => {
  try {
    if (isDbConnected()) {
      await Book.findByIdAndDelete(req.params.id);
      res.json({ message: "Book deleted" });
    } else {
      initializeBooks();
      booksStore = booksStore.filter((b) => b._id !== req.params.id);
      res.json({ message: "Book deleted" });
    }
  } catch (e) {
    initializeBooks();
    booksStore = booksStore.filter((b) => b._id !== req.params.id);
    res.json({ message: "Book deleted" });
  }
};
