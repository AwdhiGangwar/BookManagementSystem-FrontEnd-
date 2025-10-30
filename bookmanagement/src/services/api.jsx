import axios from "axios";

const API_URL = "http://localhost:8080/api"; // backend base URL

// ===============================
// 📚 BOOK APIs
// ===============================

// Get all books
export const getBooks = async () => {
    const response = await axios.get(`${API_URL}/books`);
    return response.data;
};
// Add a new book (Admin use)
export const addBook = async (book) => {
    const token = localStorage.getItem("token");
    const response = await axios.post(`${API_URL}/books`, book, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
};

// Delete a book (Admin use)
export const deleteBook = async (id) => {
    const token = localStorage.getItem("token");
    const response = await axios.delete(`${API_URL}/books/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
};

// ===============================
// 👤 USER AUTH APIs
// ===============================

// Register user
export const registerUser = async (userData) => {
    const response = await axios.post(`${API_URL}/auth/register`, userData);
    return response.data;
};

// Login user
export const loginUser = async (credentials) => {
    const response = await axios.post(`${API_URL}/auth/login`, credentials);
    return response.data;
};

// ===============================
// 📖 BORROWED BOOK APIs
// ===============================

// Borrow a book (fixed URL)
export const borrowBook = async (bookId) => {
    const response = await axios.post(`${API_URL}/borrowed-books/${bookId}`);
    return response.data;
};
// Get borrowing history (fixed URL)
export const getBorrowedHistory = async () => {
    const response = await axios.get(`${API_URL}/borrowed-books/history`);
    return response.data;
};
