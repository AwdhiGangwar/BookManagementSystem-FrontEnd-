import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
    return (
        <div className="home-container min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300">
            {/* Header */}
            <header className="home-header text-center py-12">
                <h1 className="mx-10 my-6 text-red-800 dark:text-red-400 dark:border-red-400 font-bold text-5xl md:text-7xl inline-block px-4 py-2 rounded-xl shadow-lg">
                    Welcome to CoCo's Library
                </h1>
                <p className="text-lg mt-4 text-gray-600 dark:text-gray-300">
                    Your personal library organizer
                </p>
            </header>

            {/* Auth Buttons */}
            <div className="auth-buttons flex justify-center gap-6 mt-8">
                <Link
                    to="/login"
                    className="px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
                >
                    Login
                </Link>
                <Link
                    to="/register"
                    className="px-6 py-3 bg-green-600 dark:bg-green-500 text-white font-semibold rounded-lg hover:bg-green-700 dark:hover:bg-green-600 transition-colors"
                >
                    Register
                </Link>
            </div>

            {/* Features Section */}
            <section className="features-section mt-16 text-center">
                <h2 className="text-3xl font-bold mb-8">Features</h2>
                <div className="features-grid grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
                    <div className="feature-card p-6 bg-gray-100 dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all">
                        <h3 className="text-2xl font-semibold mb-2">Manage Books</h3>
                        <p>Add, edit, and organize your book collection</p>
                    </div>
                    <div className="feature-card p-6 bg-gray-100 dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all">
                        <h3 className="text-2xl font-semibold mb-2">Track Reading</h3>
                        <p>Keep track of books you've read and want to read</p>
                    </div>
                    <div className="feature-card p-6 bg-gray-100 dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all">
                        <h3 className="text-2xl font-semibold mb-2">Book Reviews</h3>
                        <p>Share your thoughts and read others' reviews</p>
                    </div>
                </div>
            </section>
            {/* How It Works Section */}
            <section className="how-it-works-section mt-20 text-center px-6 md:px-24">
                <h2 className="text-3xl font-bold mb-10">How It Works</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    <div className="step-card bg-gray-100 dark:bg-gray-800 p-8 rounded-xl shadow-md hover:shadow-xl transition-all">
                        <h3 className="text-2xl font-semibold mb-3">1️⃣ Create an Account</h3>
                        <p className="text-gray-700 dark:text-gray-300">
                            Sign up and set up your personal library profile in seconds.
                        </p>
                    </div>

                    <div className="step-card bg-gray-100 dark:bg-gray-800 p-8 rounded-xl shadow-md hover:shadow-xl transition-all">
                        <h3 className="text-2xl font-semibold mb-3">2️⃣ Add Your Books</h3>
                        <p className="text-gray-700 dark:text-gray-300">
                            Add the books you own or plan to read — manage them easily.
                        </p>
                    </div>

                    <div className="step-card bg-gray-100 dark:bg-gray-800 p-8 rounded-xl shadow-md hover:shadow-xl transition-all">
                        <h3 className="text-2xl font-semibold mb-3">3️⃣ Track & Enjoy</h3>
                        <p className="text-gray-700 dark:text-gray-300">
                            Keep track of your progress and share reviews with friends.
                        </p>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="about-section mt-20 text-center px-6 md:px-24">
                <h2 className="text-3xl font-bold mb-4">About Us</h2>
                <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                    We provide a comprehensive book management solution to help you organize
                    your reading life. Whether you're a casual reader or a book enthusiast,
                    our platform helps you keep track of your library.
                </p>
            </section>

            {/* Footer */}
            <footer className="home-footer text-center py-6 mt-20 border-t border-gray-300 dark:border-gray-700">
                <p>&copy; 2025 CoCo's Library. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Home;
