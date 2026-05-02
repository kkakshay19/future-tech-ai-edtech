"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <nav className="flex justify-between items-center px-6 md:px-8 py-4 border-b bg-white">

      {/* Logo */}
      <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
        Future Tech
      </h1>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-6">
        <a href="/" className="hover:text-blue-500">Home</a>
        <a href="/courses" className="hover:text-blue-500">Courses</a>

        {!isLoggedIn ? (
          <>
            <a
              href="/login"
              className="px-4 py-2 border rounded-lg hover:bg-gray-100"
            >
              Login
            </a>

            <a
              href="/register"
              className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800"
            >
              Sign Up
            </a>
          </>
        ) : (
          <>
            <a href="/dashboard" className="text-xl">👤</a>

            <button
              onClick={handleLogout}
              className="px-4 py-2 border rounded-lg hover:bg-gray-100"
            >
              Logout
            </button>
          </>
        )}
      </div>

      {/* Mobile */}
      <div className="md:hidden">
        {isLoggedIn ? (
          <a href="/dashboard">👤</a>
        ) : (
          <a href="/login" className="text-blue-500">Login</a>
        )}
      </div>

    </nav>
  );
}