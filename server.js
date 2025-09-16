const express = require('express');
const app = express();
app.use(express.json());

let books = [
    { id: 1, isbn: '9780743273565', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', reviews: [] },
    { id: 2, isbn: '9780061120084', title: 'To Kill a Mockingbird', author: 'Harper Lee', reviews: [] },
    { id: 3, isbn: '9780451524935', title: '1984', author: 'George Orwell', reviews: [] }
];

app.get('/books', (req, res) => {
    res.json(books);
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
app.get('/books/isbn/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    const book = books.find(b => b.isbn === isbn);
    if (book) {
        res.json(book);
    } else {
        res.status(404).json({ error: 'Book not found' });
    }
});
app.get('/books/author/:author', (req, res) => {
    const author = req.params.author;
    const booksByAuthor = books.filter(b => b.author === author);
    res.json(booksByAuthor);
});
app.get('/books/title/:title', (req, res) => {
    const title = req.params.title;
    const booksByTitle = books.filter(b => b.title === title);
    res.json(booksByTitle);
});
app.get('/books/review/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    const book = books.find(b => b.isbn === isbn);
    if (book) {
        res.json(book.reviews);
    } else {
        res.status(404).json({ error: 'Book not found' });
    }
});
let users = [];

app.post('/register', (req, res) => {
    const { username, password } = req.body;
    if (users.find(u => u.username === username)) {
        return res.status(400).json({ error: 'User already exists' });
    }
    users.push({ username, password });
    res.json({ message: 'User registered successfully' });
});
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
        res.json({ message: 'Login successful' });
    } else {
        res.status(401).json({ error: 'Invalid credentials' });
    }
});
app.post('/books/review/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    const { username, review } = req.body;
    const book = books.find(b => b.isbn === isbn);
    if (book) {
        const existingReview = book.reviews.find(r => r.username === username);
        if (existingReview) {
            existingReview.review = review;
        } else {
            book.reviews.push({ username, review });
        }
        res.json({ message: 'Review added/updated successfully' });
    } else {
        res.status(404).json({ error: 'Book not found' });
    }
});
app.delete('/books/review/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    const { username } = req.body;
    const book = books.find(b => b.isbn === isbn);
    if (book) {
        book.reviews = book.reviews.filter(r => r.username !== username);
        res.json({ message: 'Review deleted successfully' });
    } else {
        res.status(404).json({ error: 'Book not found' });
    }
});
const axios = require('axios');
const express = require('express');
const app = express();
const port = 3000;

app.get('/async-books', async function (req, res) {
  try {
    const response = await axios.get('http://localhost:3000/books');
    res.status(200).json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Error fetching book list", error: error.message });
  }
});

app.get('/promise-books', function (req, res) {
  const promise = new Promise((resolve, reject) => {
    axios.get('http://localhost:3000/books')
      .then(response => resolve(response.data))
      .catch(error => reject(error));
  });

  promise
    .then(data => res.status(200).json(data))
    .catch(error => res.status(500).json({ message: "Error fetching book list", error: error.message }));
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});


public_users.get('/isbn-async/:isbn', async function (req, res) {
  const isbn = req.params.isbn;
  try {
    const response = await axios.get(`http://localhost:3000/isbn/${isbn}`);
    res.status(200).json(response.data);
  } catch (error) {
    res.status(404).json({ message: "Book not found", error: error.message });
  }
});

public_users.get('/isbn-promise/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  const promise = new Promise((resolve, reject) => {
    axios.get(`http://localhost:3000/isbn/${isbn}`)
      .then(response => resolve(response.data))
      .catch(error => reject(error));
  });

  promise
    .then(data => res.status(200).json(data))
    .catch(error => res.status(404).json({ message: `Book with ISBN ${isbn} not found`, error: error.message }));
});
public_users.get('/author-async/:author', async function (req, res) {
  const author = req.params.author;
  try {
    const response = await axios.get(`http://localhost:3000/author/${encodeURIComponent(author)}`);
    res.status(200).json(response.data);
  } catch (error) {
    res.status(404).json({ message: "Author not found", error: error.message });
  }
});

public_users.get('/author-promise/:author', function (req, res) {
  const author = req.params.author;
  const promise = new Promise((resolve, reject) => {
    axios.get(`http://localhost:3000/author/${encodeURIComponent(author)}`)
      .then(response => resolve(response.data))
      .catch(error => reject(error));
  });

  promise
    .then(data => res.status(200).json(data))
    .catch(error => res.status(404).json({ message: "Author not found", error: error.message }));
});
public_users.get("/title/:title", async function (req, res) {
    try {
        const title = req.params.title;
        const response = await axios.get(`http://localhost:5000/title/${encodeURIComponent(title)}`);
        res.status(200).json(response.data);
    } catch (error) {
        res.status(404).json({ message: "Title not found", error: error.message });
    }
});
public_users.get("/title/:title", function (req, res) {
    const title = req.params.title;

    const promise = new Promise((resolve, reject) => {
        axios.get(`http://localhost:5000/title/${encodeURIComponent(title)}`)
            .then(response => resolve(response.data))
            .catch(error => reject(error));
    });

    promise
        .then(data => res.status(200).json(data))
        .catch(error => res.status(404).json({ message: "Title not found", error: error.message }));
});
module.exports = public_users;




