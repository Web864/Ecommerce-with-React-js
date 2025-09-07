import React from "react";
import { motion } from "framer-motion";
import womenImg from "../assets/Images/Clothes/summer/women.avif";
import menImg from "../assets/Images/Clothes/summer/men.avif";
import kidsImg from "../assets/Images/Clothes/summer/Kids.avif";
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from "../utils/motionConfig";

const summerProducts = [
  { id: 1, img: womenImg, name: "Female Dress" },
  { id: 2, img: menImg, name: "Male Dress" },
  { id: 3, img: kidsImg, name: "Kids Stock" },
];

export default function SummerSale() {
  return (
    <section className="py-20 bg-gradient-to-b from-yellow-100 to-white dark:from-yellow-900 dark:to-gray-900">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Heading */}
        <motion.h2
          className="text-4xl font-extrabold text-center mb-14 text-gray-900 dark:text-gray-100"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          Summer Collection ☀️
        </motion.h2>

        {/* Product Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {summerProducts.map((product, i) => (
            <motion.div
              key={product.id}
              className="relative overflow-hidden rounded-2xl shadow-lg group cursor-pointer"
              variants={i % 2 === 0 ? fadeInLeft : fadeInRight}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
            >
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-72 object-cover group-hover:scale-110 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-end justify-center p-6">
                <h3 className="text-xl font-bold text-white drop-shadow-lg">
                  {product.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
