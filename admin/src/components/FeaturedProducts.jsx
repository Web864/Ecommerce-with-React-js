import React from "react";
import { products } from "../data/productData";
import { motion } from "framer-motion";
import { ShoppingCartIcon, EyeIcon } from "@heroicons/react/outline";
import { useCart } from "../context/CartContext";

export default function FeaturedProductsHome() {
  const { addToCart } = useCart();

  // Only featured products
  const featuredProducts = products.filter((p) => p.isFeatured);

  return (
    <section className="py-12 bg-gray-100">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-8 text-center">Featured Products</h2>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <motion.div
              key={product.id}
              className="bg-white shadow-md rounded-lg overflow-hidden group relative"
              whileHover={{ scale: 1.05 }}
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-48 object-cover group-hover:opacity-90 transition"
                />

                {/* Action Buttons */}
                <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition">
                  <button
                    className="bg-yellow-500 text-white p-2 rounded-full shadow hover:bg-yellow-600"
                    onClick={() => addToCart(product)}
                  >
                    <ShoppingCartIcon className="h-5 w-5" />
                  </button>
                  <button
                    className="bg-white text-gray-700 p-2 rounded-full shadow hover:bg-gray-200"
                  >
                    <EyeIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 text-center">
                <h4 className="font-semibold mb-2">{product.name}</h4>
                <p className="text-yellow-500 font-bold">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Products Button */}
        <div className="mt-8 text-center">
          <a
            href="/shop"
            className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-600 transition"
          >
            View All Products
          </a>
        </div>
      </div>
    </section>
  );
}
