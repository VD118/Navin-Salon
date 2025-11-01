import React, { useState } from "react";

const Navbar = () => {
  const [showImages, setShowImages] = useState(false);

  const images = [
    "https://images.unsplash.com/photo-1605497788044-5a32c7078486?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aGFpcmN1dHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
    "https://plus.unsplash.com/premium_photo-1661645788141-8196a45fb483?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aGFpcmN1dHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
    "https://images.unsplash.com/photo-1593702295094-aea22597af65?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGhhaXJjdXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
    "https://images.unsplash.com/photo-1553521041-d168abd31de3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGhhaXJjdXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
  ];

  return (
    <nav className="bg-white shadow-md relative">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-xl font-bold text-green-600">NavinSalon</div>

        {/* Menu Items */}
        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
          {/* PRODUCTS DROPDOWN */}
          <li className="relative group cursor-pointer">
            <span className="hover:text-blue-600 transition">Products</span>
            <ul className="absolute left-0 mt-2 hidden group-hover:block bg-white shadow-lg rounded-lg py-2 w-44 z-20">
              <li>
                <a
                  href="/product1"
                  className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-600"
                >
                  Hair Dryer
                </a>
              </li>
              <li>
                <a
                  href="/product2"
                  className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-600"
                >
                  Anti-Dandruff Shampoo
                </a>
              </li>
              <li>
                <a
                  href="/product3"
                  className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-600"
                >
                  Hair Gel
                </a>
              </li>
            </ul>
          </li>

          {/* SERVICES DROPDOWN */}
          <li className="relative group cursor-pointer">
            <span className="hover:text-blue-600 transition">Services</span>
            <ul className="absolute left-0 mt-2 hidden group-hover:block bg-white shadow-lg rounded-lg py-2 w-44 z-20">
              <li>
                <a
                  href="/consulting"
                  className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-600"
                >
                  Consulting
                </a>
              </li>
              <li>
                <a
                  href="/maintenance"
                  className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-600"
                >
                  Maintenance
                </a>
              </li>
              <li>
                <a
                  href="/support"
                  className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-600"
                >
                  Support
                </a>
              </li>
            </ul>
          </li>

          {/* Other Links */}
          <li className="hover:text-blue-600 transition">
            <a href="/pricing">Prices</a>
          </li>
          <li className="hover:text-blue-600 transition">
            <a href="/centres">Centres</a>
          </li>
        </ul>

        {/* Auth Buttons */}
        <div className="space-x-4 relative">
          {/* Pictures Button with Image Box */}
          <div
            className="inline-block relative"
            onMouseEnter={() => setShowImages(true)}
            onMouseLeave={() => setShowImages(false)}
          >
            <button className="px-4 py-2 rounded-md text-gray-700 hover:bg-gray-100 transition">
              Pictures
            </button>

            {showImages && (
              <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg p-3 grid grid-cols-2 gap-2 z-30">
                {images.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`pic-${index}`}
                    className="w-full h-24 object-cover rounded-md hover:scale-105 transition-transform"
                  />
                ))}
              </div>
            )}
          </div>

          <button className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition">
            Our Experts Talk's
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
