import React, { useState, useEffect } from "react";
import logoImg from "../assets/Icons/logo.jpg";
import { Link } from "react-router-dom";
import { ShoppingCartIcon, UserIcon, HeartIcon, SearchIcon, MenuIcon, XIcon } from "@heroicons/react/outline";
import { useCart } from "../context/CartContext";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const { totalItems } = useCart();
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Apply dark mode globally
  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Orders", path: "/orders" },
    { name: "Blogs", path: "/blogs" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="top-0 left-0\ w-full bg-white dark:bg-gray-900 z-50 shadow-md transition-colors duration-300">
      <div className="max-w-[100vw] mx-auto px-4 py-3 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="flex items-center shrink-0">
          <img src={logoImg} alt="Logo" className="h-10 w-auto" />
        </Link>

        {/* Desktop search */}
        <div className="hidden md:flex flex-1 justify-center px-4">
          <div className="flex items-center w-80 bg-gray-100 dark:bg-gray-700 rounded-lg px-2 py-1 transition-colors duration-300">
            <SearchIcon className="h-5 w-5 text-gray-500 dark:text-gray-300" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="w-full bg-transparent outline-none px-2 text-gray-700 dark:text-gray-200 text-sm"
            />
          </div>
        </div>

        {/* Icons & Mobile menu */}
        <div className="flex items-center space-x-3">
          {/* Dark/Light Mode Switch */}
          <div
            onClick={() => setDarkMode(!darkMode)}
            className="relative w-12 h-6 cursor-pointer"
          >
            <span className="absolute inset-0 bg-gray-300 dark:bg-gray-600 rounded-full transition-colors duration-300"></span>
            <span className={`absolute top-0 left-0 w-6 h-6 bg-white rounded-full shadow transform transition-transform duration-300 ${darkMode ? "translate-x-6" : "translate-x-0"}`}></span>
          </div>

          {/* Wishlist */}
          <button className="relative text-gray-700 dark:text-gray-300 hover:text-yellow-500 transition-colors duration-300">
            <HeartIcon className="h-6 w-6" />
          </button>

          {/* Cart */}
          <Link to="/cart" className="relative">
            <ShoppingCartIcon className="h-6 w-6 text-gray-700 dark:text-gray-300 hover:text-yellow-500 transition-colors duration-300" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-500 text-white text-xs px-1 rounded-full">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Login */}
          <Link to="/login" className="text-gray-700 dark:text-gray-300 hover:text-yellow-500 transition-colors duration-300">
            <UserIcon className="h-6 w-6" />
          </Link>

          {/* Mobile menu button */}
          <button className="md:hidden ml-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <XIcon className="h-6 w-6 text-gray-700 dark:text-gray-300" /> : <MenuIcon className="h-6 w-6 text-gray-700 dark:text-gray-300" />}
          </button>
        </div>
      </div>

      {/* Mobile Navbar with Slide-down Animation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-gray-100 dark:bg-gray-800 overflow-hidden"
          >
            <div className="flex flex-col space-y-2 px-6 py-3">
              {navLinks.map((link, i) => (
                <Link
                  key={i}
                  to={link.path}
                  className="text-gray-700 dark:text-gray-200 font-medium hover:text-yellow-500 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Mobile search */}
            <div className="px-6 pb-3">
              <div className="flex items-center w-full bg-gray-100 dark:bg-gray-700 rounded-lg px-2 py-1 transition-colors duration-300">
                <SearchIcon className="h-5 w-5 text-gray-500 dark:text-gray-300" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search..."
                  className="w-full bg-transparent outline-none px-2 text-gray-700 dark:text-gray-200 text-sm"
                />
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
