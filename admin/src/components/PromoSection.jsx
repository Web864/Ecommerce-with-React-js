import React from "react";
import { motion } from "framer-motion";
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from "../utils/motionConfig";
import summerVideo from "../assets/Videos/Summer.mp4";
import offImg1 from "../assets/Images/Clothes/banner-1.jpg";
import summerImg1 from "../assets/Images/Clothes/1.jpg";

// Placeholder images
const promo1 = summerImg1;
const promo2 = offImg1;
const promo3 = summerVideo;

const features = [
  {
    id: 1,
    img: promo1,
    title: "50% Discount",
    description: "Grab your favorite products at half price for a limited time.",
  },
  {
    id: 2,
    img: promo2,
    title: "30% Discount",
    description: "Limited time offer on selected items. Don’t miss out!",
  },
  {
    id: 3,
    video: promo3,
    title: "Special Deals",
    description: "Check out our exclusive deals and new arrivals today.",
  },
];

export default function PromoSection() {
  return (
    <section className="py-20  dark:bg-gray-900">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Heading */}
        <motion.h2
          className="text-4xl font-extrabold text-center mb-14 text-gray-900 dark:text-gray-100"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          Promotions & Offers 🎉
        </motion.h2>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature.id}
              className="relative group overflow-hidden rounded-2xl shadow-xl cursor-pointer bg-white dark:bg-gray-700"
              variants={i % 2 === 0 ? fadeInLeft : fadeInRight}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
            >
              {/* Media: Image or Video */}
              {feature.img && !feature.video && (
                <img
                  src={feature.img}
                  alt={feature.title}
                  className="w-full h-56 object-cover transform group-hover:scale-110 transition duration-700"
                />
              )}

              {feature.video && (
                <video
                  src={feature.video}
                  className="w-full h-56 object-cover transform group-hover:scale-110 transition duration-700"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              )}

              {/* Overlay Text */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition duration-500 flex flex-col items-center justify-center text-white text-center px-4">
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="mt-2 text-sm">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
