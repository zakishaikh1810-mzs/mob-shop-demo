// Navbar.jsx

import { useState } from "react";
import {
  FaBars,
  FaTimes,
  FaPhoneAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaClock,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
} from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Top Bar */}
      <div className="hidden lg:block bg-violet-700 text-white">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-2 text-sm">

          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <FaMapMarkerAlt />
              <span>123 Main Road, Solapur</span>
            </div>

            <div className="flex items-center gap-2">
              <FaClock />
              <span>Mon - Sat : 10:00 AM - 9:00 PM</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-lg">
            <FaInstagram className="cursor-pointer hover:text-pink-300 transition" />
            <FaFacebookF className="cursor-pointer hover:text-blue-300 transition" />
            <FaYoutube className="cursor-pointer hover:text-red-300 transition" />
          </div>

        </div>
      </div>

      {/* Main Navbar */}

      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">

        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">

          {/* Logo */}

          <div>
            <h1 className="text-3xl font-black text-violet-700">
              MOBI<span className="text-gray-900">EX</span>
            </h1>

            <p className="text-xs text-gray-500 -mt-1">
              Buy | Sell | Repair
            </p>
          </div>

          {/* Desktop Links */}

          <ul className="hidden lg:flex items-center gap-10 font-medium text-gray-700">

            <li className="cursor-pointer hover:text-violet-700 transition">
              Home
            </li>

            <li className="cursor-pointer hover:text-violet-700 transition">
              Phones
            </li>

            <li className="cursor-pointer hover:text-violet-700 transition">
              Accessories
            </li>

            <li className="cursor-pointer hover:text-violet-700 transition">
              Repair
            </li>

            <li className="cursor-pointer hover:text-violet-700 transition">
              Offers
            </li>

            <li className="cursor-pointer hover:text-violet-700 transition">
              Contact
            </li>

          </ul>

          {/* Right Buttons */}

          <div className="hidden lg:flex items-center gap-4">

            <button className="flex items-center gap-2 border border-violet-700 px-5 py-2 rounded-full hover:bg-violet-700 hover:text-white transition">

              <FaPhoneAlt />

              Call Now

            </button>

            <button className="flex items-center gap-2 bg-green-500 text-white px-5 py-2 rounded-full hover:bg-green-600 transition">

              <FaWhatsapp />

              WhatsApp

            </button>

          </div>

          {/* Mobile */}

          <button
            onClick={() => setOpen(true)}
            className="lg:hidden text-2xl"
          >
            <FaBars />
          </button>

        </div>

      </nav>

      {/* Mobile Menu */}

      <div
        className={`fixed inset-0 z-[100] bg-black/50 transition ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >

        <div
          className={`absolute right-0 top-0 h-full w-72 bg-white transition-transform duration-300 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >

          <div className="flex justify-between items-center p-6 border-b">

            <h2 className="text-2xl font-bold text-violet-700">
              Menu
            </h2>

            <button onClick={() => setOpen(false)}>
              <FaTimes size={24} />
            </button>

          </div>

          <ul className="flex flex-col gap-6 p-6 font-medium text-gray-700">

            <li>Home</li>
            <li>Phones</li>
            <li>Accessories</li>
            <li>Repair</li>
            <li>Offers</li>
            <li>Contact</li>

          </ul>

          <div className="px-6 flex flex-col gap-4">

            <button className="bg-violet-700 text-white py-3 rounded-full flex items-center justify-center gap-2">

              <FaPhoneAlt />

              Call Now

            </button>

            <button className="bg-green-500 text-white py-3 rounded-full flex items-center justify-center gap-2">

              <FaWhatsapp />

              WhatsApp

            </button>

          </div>

        </div>

      </div>
    </>
  );
};

export default Navbar;