import React from "react";
import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";
import { TrashIcon } from "@heroicons/react/outline";

export default function CartPage() {
  const {
    cartItems,
    removeFromCart,
    updateQty,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();

  return (
    <section className="container mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold mb-6 text-center">Your Cart</h2>

      {cartItems.length === 0 ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-gray-600"
        >
          Your cart is empty 🛒
        </motion.p>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="flex-1 space-y-6">
            {cartItems.map((item) => (
              <motion.div
                key={item.id}
                className="flex items-center bg-white shadow-md rounded-lg p-4 hover:shadow-xl transition"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: "spring", stiffness: 70 }}
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-md"
                />

                {/* Details */}
                <div className="ml-4 flex-1">
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-yellow-600 font-bold">{item.price}</p>
                  <p className="text-gray-500 text-sm">
                    Subtotal: ${(parseFloat(item.price.replace("$","")) * item.qty).toFixed(2)}
                  </p>

                  {/* Quantity Controls */}
                  <div className="flex items-center mt-2 space-x-3">
                    <button
                      onClick={() => updateQty(item.id, Math.max(1, item.qty - 1))}
                      className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300 transition"
                    >
                      -
                    </button>
                    <span className="px-3">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.id, item.qty + 1)}
                      className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300 transition"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="ml-4 text-red-500 hover:text-red-700 transition"
                >
                  <TrashIcon className="h-6 w-6" />
                </button>
              </motion.div>
            ))}
          </div>

          {/* Cart Summary */}
          <motion.div
            className="bg-white shadow-lg rounded-lg p-6 lg:w-96 flex-shrink-0 sticky top-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
            <p className="mb-2">Total Items: {totalItems}</p>
            <p className="mb-4 font-bold text-yellow-600">
              Total: ${totalPrice.toFixed(2)}
            </p>

            <button className="w-full bg-yellow-500 text-white py-2 rounded-lg font-semibold hover:bg-yellow-600 transition mb-3">
              Proceed to Checkout
            </button>
            <button
              onClick={clearCart}
              className="w-full bg-red-500 text-white py-2 rounded-lg font-semibold hover:bg-red-600 transition"
            >
              Clear Cart
            </button>
          </motion.div>
        </div>
      )}
    </section>
  );
}
