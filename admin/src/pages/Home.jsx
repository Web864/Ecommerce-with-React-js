import React from "react";
import { motion } from "framer-motion";
import Hero from "../components/Hero";
import PromoSection from "../components/PromoSection";
import SummerSale from "../components/SummerSale";
import mensfashionImg from "../assets/Images/Clothes/fashion/mens-fashion.avif"
import femalesfashionImg from "../assets/Images/Clothes/fashion/female-fashion.webp"
import watchImg from "../assets/Images/Watches/17.jpg"
import footImg from "../assets/Images/Footwear/9.jpg"
import boyImg from "../assets/Images/Comment/boy.avif";
import girlImg from "../assets/Images/Comment/girls.avif";
import boyImg1 from "../assets/Images/Comment/boy1.avif";
import BannerCollection from "../components/BannerCollection";

// Sample Data
const categories = [
  { id: 1, name: "Men's Fashion", img: mensfashionImg },
  { id: 2, name: "Women's Fashion", img: femalesfashionImg },
  { id: 3, name: "Watch", img: watchImg},
  { id: 4, name: "Footwear", img: footImg },
];

const testimonials = [
  { id: 1, name: "Sara", review: "Amazing quality! Loved my order 💖", img: boyImg},
  { id: 2, name: "Ali", review: "Fast delivery and great service!", img: girlImg },
  { id: 3, name: "John", review: "Trendy products at best prices 👌", img: boyImg1 },
];

export default function Home() {
  return (
    <main className="bg-white dark:bg-gray-900 transition-colors duration-500">
      {/* ✅ Hero Section */}
      <Hero />

      {/* ✅ Promo Section */}
      <PromoSection />

      {/* ✅ Summer Collection */}
      <SummerSale />

      {/* ✅ Featured Categories */}
      <section className="py-20 container mx-auto px-6">
        <motion.h2
          className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Featured Categories
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              className="relative group rounded-xl overflow-hidden shadow-lg cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <img
                src={cat.img}
                alt={cat.name}
                className="w-full h-52 object-cover group-hover:scale-110 transition duration-700"
              />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <h3 className="text-lg font-bold text-white">{cat.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
          <BannerCollection />
      {/* ✅ Testimonials */}
      <section className="py-20 bg-gray-100 dark:bg-gray-800">
        <div className="container mx-auto px-6">
          <motion.h2
            className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            What Our Customers Say
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 text-center"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
              >
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-16 h-16 rounded-full mx-auto mb-4"
                />
                <p className="text-gray-600 dark:text-gray-300 italic mb-3">
                  "{t.review}"
                </p>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  {t.name}
                </h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ✅ Newsletter */}
      <section className="py-16 bg-yellow-500 dark:bg-yellow-600 text-center px-4">
  <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
    Stay Updated with Trendify
  </h2>
  <p className="text-white mb-6 text-sm sm:text-base">
    Subscribe to get latest offers, updates & new arrivals.
  </p>
  <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
    <input
      type="email"
      placeholder="Enter your email"
      className="px-4 py-2 rounded-lg sm:rounded-r-none sm:rounded-l-lg w-full sm:w-64 outline-none text-gray-800"
    />
    <button className="px-6 py-2 bg-black text-white rounded-lg sm:rounded-l-none sm:rounded-r-lg hover:bg-gray-800 transition w-full sm:w-auto">
      Subscribe
    </button>
  </div>
</section>

    </main>
  );
}
