import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import girl from "./../assets/girl.jpg";

const Content = () => {
  const [showPopup, setShowPopup] = useState(false);

  const handleBooking = () => {
    setShowPopup(true);
    // hide popup after 2 seconds
    setTimeout(() => setShowPopup(false), 2000);
  };

  return (
    <div className="flex flex-col-reverse lg:flex-row items-center justify-between px-6 py-16 max-w-7xl mx-auto relative">
      {/* Text Content */}
      <motion.div
        className="lg:w-1/2 space-y-6"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
          We Bring Superb <br />
          Hair Salon At <br />
          Your DoorStep
        </h1>
        <p className="text-lg text-gray-600">
          Get better Service faster — with experts, demo videos, and <br />
          clean and smooth experiences.
        </p>

        {/* Button */}
        <button
          onClick={handleBooking}
          className="bg-blue-600 text-white px-6 py-3 rounded-md text-lg hover:bg-blue-700 transition duration-300 ease-in-out"
        >
          Book-Online
        </button>
      </motion.div>

      {/* Image Content */}
      <motion.div
        className="lg:w-1/2 mb-12 lg:mb-0"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aGFpciUyMHNhbG9ufGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600"
          alt="Hair Salon"
          className="w-full h-auto p-3 rounded-lg shadow-lg"
        />
      </motion.div>

      {/* Popup message */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-green-100 border border-green-400 text-green-800 px-6 py-3 rounded-md shadow-md"
          >
            Our Booking in Progress
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Content;
