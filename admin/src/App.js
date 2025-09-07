import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollProgress from "./components/ScrollProgress";
import Header from "./components/Header";
import BackToTop from "./components/BackToTop";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Shop from "./pages/Shop";
import CartPage from "./pages/CartPage"; // Import your Cart page

function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Apply dark mode globally
  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  return (
    <Router>
      <ScrollProgress />
      <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        {/* Header with dark mode toggle */}
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />

        {/* Optional secondary navigation */}
        <NavBar />

        {/* Main content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/cart" element={<CartPage />} /> {/* Added Cart route */}
            <Route path="*" element={<div className="p-8 text-center">Page Not Found</div>} /> {/* 404 fallback */}
          </Routes>
        </main>

        <Footer />
      </div>

      <BackToTop />
    </Router>
  );
}

export default App;
