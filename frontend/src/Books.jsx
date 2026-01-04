import { useEffect, useState } from "react";
import axios from "axios";



const API_URL = "http://localhost:5000/api/books";

function Books() {
  const [books, setBooks] = useState([]);

  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    publishedYear: "",
    availableCopies: "",
  });

  const [editingId, setEditingId] = useState(null);

  // 🔹 Fetch books
  const fetchBooks = async () => {
    const res = await axios.get(API_URL);
    setBooks(res.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // 🔹 Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔹 Add or Update book
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await axios.put(`${API_URL}/${editingId}`, form);
      setEditingId(null);
    } else {
      await axios.post(API_URL, form);
    }

    setForm({
      title: "",
      author: "",
      category: "",
      publishedYear: "",
      availableCopies: "",
    });

    fetchBooks();
  };

  // 🔹 Delete book
  const deleteBook = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchBooks();
  };

  // 🔹 Edit book
  const editBook = (book) => {
    setForm(book);
    setEditingId(book._id);
  };

  return (
    <div>
      <header className="header">
        <h1>Library Management System</h1>
      </header>
      
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          required
        />
        <br />

        <input
          name="author"
          placeholder="Author"
          value={form.author}
          onChange={handleChange}
          required
        />
        <br />

        <input
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          required
        />
        <br />

        <input
          name="publishedYear"
          placeholder="Published Year"
          value={form.publishedYear}
          onChange={handleChange}
          required
        />
        <br />

        <input
          name="availableCopies"
          placeholder="Available Copies"
          value={form.availableCopies}
          onChange={handleChange}
          required
        />
        <br />

        <button type="submit">
          {editingId ? "Update Book" : "Add Book"}
        </button>
      </form>

      <hr />
      {/* ---- Book List ---- */}
      <h3>Books List</h3>

      <ul>
        {books.map((book) => (
          <li key={book._id}>
            <b>{book.title}</b> – {book.author}

            <button
              onClick={() => {
                setForm(book);
                setEditingId(book._id);
              }}
              style={{ marginLeft: "10px" }}
            >
              Edit
            </button>

            <button
              onClick={async () => {
                await axios.delete(`${API_URL}/${book._id}`);
                fetchBooks();
              }}
              style={{ marginLeft: "5px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Books;

