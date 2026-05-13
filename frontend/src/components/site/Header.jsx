import React, { useState } from "react";
import logo from "../../assets/logo.jpg";
import { Link } from "react-router-dom";
import { Menu, X, Search } from "lucide-react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-2 py-1 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <img src={logo} alt="Food Delivery Logo" className="h-14 w-auto" />
        </Link>

        <nav className="hidden md:flex items-center gap-8 font-medium text-gray-700">
          <Link to="/" className="hover:text-orange-500 transition">
            Home
          </Link>

          <Link to="/about" className="hover:text-orange-500 transition">
            About
          </Link>

          <Link to="/contact" className="hover:text-orange-500 transition">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center border border-gray-300 rounded-lg px-3 py-1">
            <Search size={18} className="text-gray-500" />

            <input
              type="text"
              placeholder="Search..."
              className="outline-none px-2"
            />
          </div>

          <Link
            to="/login"
            className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition"
          >
            Login
          </Link>

          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4 flex flex-col gap-4 font-medium text-gray-700">
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          <Link to="/about" onClick={() => setMenuOpen(false)}>
            About
          </Link>

          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>

          <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2">
            <Search size={18} className="text-gray-500" />

            <input
              type="text"
              placeholder="Search..."
              className="outline-none px-2 w-full"
            />
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
