import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import hero1 from "../assets/Images/hero-bg.jpg";
import hero2 from "../assets/Images/Watches/1.jpg";
import hero3 from "../assets/Images/Footwear/1.jpg";
import hero4 from "../assets/Images/Clothes/1.jpg";

const banners = [
  {
    id: 1,
    title: "Discover Trendy Clothing",
    subtitle: "Find your style with exclusive collections",
    image: hero1,
  },
  {
    id: 2,
    title: "Luxury Watches",
    subtitle: "Timeless designs at unbeatable prices",
    image: hero2,
  },
  {
    id: 3,
    title: "Stylish Footwear",
    subtitle: "Step into comfort and style",
    image: hero3,
  },
  {
    id: 4,
    title: "Branded Clothes",
    subtitle: "Step into style with our exclusive collection of branded clothes — where fashion meets quality to make every moment unforgettable.",
    image: hero4,
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[600px] overflow-hidden">
      <AnimatePresence>
        {banners.map(
          (banner, i) =>
            i === current && (
              <motion.div
                key={banner.id}
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${banner.image})` }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
              >
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/50"></div>

                {/* Content */}
                <div className="relative container mx-auto px-6 h-full flex flex-col justify-center items-center text-center text-white">
                  <motion.h1
                    className="text-4xl md:text-6xl font-bold mb-4"
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                  >
                    {banner.title}
                  </motion.h1>
                  <motion.p
                    className="text-lg md:text-xl mb-6"
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                  >
                    {banner.subtitle}
                  </motion.p>
                  <Link to="/shop">
                    <motion.button
                      className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-600 transition"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Shop Now
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
            )
        )}
      </AnimatePresence>

      {/* Carousel Controls */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full ${
              i === current ? "bg-yellow-500" : "bg-white/50"
            }`}
          ></button>
        ))}
      </div>
    </section>
  );
}
