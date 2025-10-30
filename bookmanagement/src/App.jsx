import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Components/Home";
import Login from "./Components/Login";
import Register from "./Components/Register";
import UserDashboard from "./Components/UserDashboard";
import AdminDashboard from "./Components/AdminDashboard";
function App() {
    const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === "dark") {
            root.classList.add("dark");
        } else {
            root.classList.remove("dark");
        }
        localStorage.setItem("theme", theme);
    }, [theme]);

    return (
        <BrowserRouter>
            <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
                {/* Theme Toggle Button */}
                <div className="p-4 flex justify-end">
                    <button
                        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                        className="px-4 py-2 bg-gray-200 dark:bg-gray-800 rounded-md text-sm font-semibold transition-colors"
                    >
                        {theme === "light" ? "🌙 Dark" : "☀️ Light"}
                    </button>
                </div>

                {/* Routes */}
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/user/dashboard" element={<UserDashboard />} />
                    <Route path="/admin/dashboard" element={<AdminDashboard />} />

                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;
