import express from "express";
import { BOOKS } from "./book.js";

const app = express();

app.get("/", (req, res) => {
  res.send("📚 Номын сангийн server ажиллаж байна!");
});

app.get("/books", (req, res) => {
  const { maxPrice, genre } = req.query;
  let a = null;

  if (maxPrice && genre) {
    a = BOOKS.filter((book) => {
      if (book.price <= Number(maxPrice) && book.genre === genre) {
        return book;
      }
    });
  } else if (genre) {
    a = BOOKS.filter((book) => book.genre === genre);
  } else if (maxPrice) {
    a = BOOKS.filter((book) => book.price <= Number(maxPrice));
  }

  if (a) {
    res.json(a);
  } else {
    res.json(BOOKS);
  }
});

app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = BOOKS.find((book) => book.id === id);
  if (id > 12) {
    res.send("Ном олдсонгүй");
  } else {
    res.send(book);
  }
});

app.get("/random", (req, res) => {
  const randomId = Math.floor(Math.random() * BOOKS.length);
  console.log(randomId);

  res.json(BOOKS[randomId]);
});

app.listen(4000, (error) => {
  if (error) throw error;
  console.log(`http://localhost:4000`);
});
