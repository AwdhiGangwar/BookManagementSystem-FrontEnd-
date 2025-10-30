import React, { useEffect, useState } from "react";
import { getBooks, borrowBook, getBorrowedHistory } from "../services/api";

const UserDashboard = () => {
    const [books, setBooks] = useState([]);
    const [borrowed, setBorrowed] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const available = await getBooks();
            const history = await getBorrowedHistory();
            setBooks(available);
            setBorrowed(history);
        };
        fetchData();
    }, []);

    const handleBorrow = async (bookId) => {
        await borrowBook(bookId);
        alert("Book borrowed successfully!");
        const updatedHistory = await getBorrowedHistory();
        setBorrowed(updatedHistory);
    };

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-6 text-center">📚 User Dashboard</h1>

            {/* Available Books */}
            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">Available Books</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {books.map((book) => (
                        <div key={book.id} className="p-4 bg-white dark:bg-gray-800 rounded shadow">
                            <h3 className="text-xl font-bold">{book.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400">{book.author}</p>
                            <button
                                onClick={() => handleBorrow(book.id)}
                                className="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                            >
                                Borrow
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Borrowed Books */}
            <section>
                <h2 className="text-2xl font-semibold mb-4">My Borrowed Books</h2>
                {borrowed.length === 0 ? (
                    <p>No borrowed books yet.</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {borrowed.map((b) => (
                            <div key={b.id} className="p-4 bg-green-100 dark:bg-gray-700 rounded shadow">
                                <h3 className="text-xl font-bold">{b.bookTitle}</h3>
                                <p>Borrowed On: {b.borrowedDate}</p>
                                <p>Return By: {b.returnDate}</p>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default UserDashboard;
