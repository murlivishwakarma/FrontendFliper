
 import React, { useState } from "react";
 import { useNavigate } from "react-router-dom";
 import { Layers, Menu, X } from "lucide-react";
import Subscribe from "./Subscribe";
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-9">
            <div className="text-2xl font-bold text-slate-800 flex items-center gap-2">
              <Layers className="text-blue-600 w-8 h-8" />
              <span>
                Real<span className="font-light">Trust</span>
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-600 items-center">
            <a href="#" className=" ml-4 hover:text-blue-600 transition-colors">
              Home
            </a>
            <a href="#" className=" ml-3 hover:text-blue-600 transition-colors">
              About Us
            </a>
            <a href="#" className="hover:text-blue-600 transition-colors">
              How It Works
            </a>
            <a href="#" className="hover:text-blue-600 transition-colors">
              Our Services
            </a>
            <a
              href="#"
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded shadow-md text-sm font-semibold transition-colors"
            >
              Contact
            </a>
            <a href="#" className="hover:text-blue-600 transition-colors">
              Subscribe
            </a>

            <Subscribe />

            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => navigate("/adminPanel")}
                className="px-5 py-2.5 bg-slate-900 text-white rounded-full font-medium hover:bg-slate-800 transition-all hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Go to Admin Panel
              </button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-600"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3 border-t pt-4">
            <a
              href="#"
              className="block text-gray-600 hover:text-blue-600 font-medium"
            >
              Home
            </a>
            <a
              href="#"
              className="block text-gray-600 hover:text-blue-600 font-medium"
            >
              About Us
            </a>
            <a
              href="#"
              className="block text-gray-600 hover:text-blue-600 font-medium"
            >
              How It Works
            </a>
            <a
              href="#"
              className="block text-gray-600 hover:text-blue-600 font-medium"
            >
              Our Services
            </a>
            <a
              href="#"
              className="block bg-orange-500 text-white px-4 py-2 rounded text-center font-semibold"
            >
              Contact
            </a>
          </div>
        )}
      </div>
    </header>
  );
};
export default Navbar;