import React from "react";
import { motion } from "framer-motion";

// Assets
import summerVideo from "../assets/Videos/Summer.mp4";
import winterVideo from "../assets/Videos/winter.mp4";
import offImg1 from "../assets/Images/Clothes/banner.jpg";
import winterImg from "../assets/Images/Clothes/Winter.jpg";

const banners = [
  { id: 1, type: "img", src: offImg1, title: "20% Discount" },
  { id: 2, type: "video", src: summerVideo, title: "30% Discount" },
  { id: 3, type: "video", src: winterVideo, title: "Exclusive Sale" },
  { id: 4, type: "img", src: winterImg, title: "New Arrivals" },

];

export default function BannerCollection() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Heading */}
        <motion.h2
          className="text-4xl font-extrabold text-center mb-14 text-gray-900 dark:text-gray-100"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Collection 
        </motion.h2>

        {/* Banner Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {banners.map((banner, i) => (
            <motion.div
              key={banner.id}
              className="relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              whileHover={{ scale: 1.05 }}
              viewport={{ once: true }}
            >
              {banner.type === "img" ? (
                <img
                  src={banner.src}
                  alt={banner.title}
                  className="w-full h-56 object-cover transform group-hover:scale-110 transition duration-700"
                />
              ) : (
                <video
                  src={banner.src}
                  className="w-full h-56 object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label={banner.title}
                />
              )}

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/30 dark:bg-black/50 group-hover:bg-black/60 flex items-center justify-center transition duration-500">
                <p className="text-xl font-bold text-yellow-400 drop-shadow-lg text-center px-2">
                  {banner.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
