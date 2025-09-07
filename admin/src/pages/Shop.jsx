import React, { useState } from "react";
import { products } from "../data/productData";
import { motion } from "framer-motion";
import { ShoppingCartIcon, EyeIcon } from "@heroicons/react/outline";
import { useCart } from "../context/CartContext";

export default function Shop() {
  const { addToCart } = useCart();

  // Categories + filter
  const categories = ["All", ...new Set(products.map((p) => p.category))];
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Pagination
  const itemsPerPage = 12;
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-8 text-center">Shop All Products</h2>

        {/* Category Filters */}
        <div className="flex justify-center mb-8 flex-wrap gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setCurrentPage(1); // Reset page on category change
              }}
              className={`px-4 py-2 rounded-full font-semibold transition ${
                selectedCategory === cat
                  ? "bg-yellow-500 text-white"
                  : "bg-white text-gray-700 shadow hover:bg-yellow-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {currentProducts.map((product) => (
            <motion.div
              key={product.id}
              className="bg-white shadow-md rounded-lg overflow-hidden group relative"
              whileHover={{ scale: 1.05 }}
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-48 object-cover group-hover:opacity-90 transition"
                />
                {/* Stock badge */}
                {product.inStock === false && (
                  <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 text-xs rounded">
                    Out of Stock
                  </span>
                )}

                {/* Hover actions */}
                <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition">
                  <button
                    className="bg-yellow-500 text-white p-2 rounded-full shadow hover:bg-yellow-600"
                    onClick={() => addToCart(product)}
                  >
                    <ShoppingCartIcon className="h-5 w-5" />
                  </button>
                  <button className="bg-white text-gray-700 p-2 rounded-full shadow hover:bg-gray-200">
                    <EyeIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Product info */}
              <div className="p-4 text-center">
                <h4 className="font-semibold mb-2">{product.name}</h4>
                <p className="text-yellow-500 font-bold">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-8 gap-2 flex-wrap">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 rounded-full font-semibold transition ${
                  currentPage === i + 1
                    ? "bg-yellow-500 text-white"
                    : "bg-white text-gray-700 shadow hover:bg-yellow-400 hover:text-white"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
;