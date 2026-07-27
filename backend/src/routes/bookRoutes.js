import express from "express";
import {
  getBooks,
  getBook,
  createBook,
  updateBook,
  deleteBook,
} from "../controllers/bookController.js";
const r = express.Router();
r.get("/", getBooks);
r.get("/:id", getBook);
r.post("/", createBook);
r.put("/:id", updateBook);
r.delete("/:id", deleteBook);
export default r;
