import React, { useState, useEffect } from "react";
import { getBooks, addBook, deleteBook } from "../services/api";

const AdminDashboard = () => {
    const [books, setBooks] = useState([]);
    const [newBook, setNewBook] = useState({ title: "", author: "" });

    // Fetch all books from backend
    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const data = await getBooks();
                setBooks(data);
            } catch (err) {
                console.error("Error fetching books:", err);
            }
        };
        fetchBooks();
    }, []);

    // Add book to backend
    const handleAddBook = async () => {
        if (newBook.title && newBook.author) {
            const saved = await addBook(newBook);
            setBooks([...books, saved]);
            setNewBook({ title: "", author: "" });
        }
    };

    // Delete book from backend
    const handleDelete = async (id) => {
        await deleteBook(id);
        setBooks(books.filter((b) => b.id !== id));
    };

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>

            {/* Add Book Form */}
            <div className="flex gap-4 mb-6">
                <input
                    type="text"
                    placeholder="Book Title"
                    className="border p-2 rounded"
                    value={newBook.title}
                    onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                />
                <input
                    type="text"
                    placeholder="Author"
                    className="border p-2 rounded"
                    value={newBook.author}
                    onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
                />
                <button
                    onClick={handleAddBook}
                    className="bg-green-600 text-white px-4 py-2 rounded"
                >
                    Add
                </button>
            </div>

            {/* Book List */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {books.map((b) => (
                    <div key={b.id} className="p-4 bg-gray-100 rounded shadow relative">
                        <button
                            onClick={() => handleDelete(b.id)}
                            className="absolute top-2 right-2 text-red-600"
                        >
                            ✖
                        </button>
                        <h2 className="text-xl font-bold">{b.title}</h2>
                        <p className="text-gray-600">{b.author}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminDashboard;
