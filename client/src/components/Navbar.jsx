
import { useState } from "react";
import {
  Search,
  ShoppingCart,
  Heart,
  Menu,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useCart } from "../CartContext";
import logo from "../assets/olikh-mart-logo-transparent.png";

function Navbar() {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const { cartCount } = useCart();

  return (
    <div className="sticky top-0 z-50 w-full">

      {/* Announcement Bar */}
      <div className="bg-[#27A5C8] text-[#F8F3EC] py-4 px-3 text-center">
        <p className="text-[10px] sm:text-xs font-medium tracking-wide">
          Wall Art - Home Decor - Premium Collection
        </p>
      </div>

      {/* Main Navbar */}
      <header className="navbar-shadow bg-white px-4 md:px-12 py-2 md:py-3 relative z-50 w-full">

        <div className="w-full max-w-[1504px] mx-auto px-0 md:px-[clamp(12px,3.3vw,32px)] flex flex-wrap md:flex-nowrap items-center justify-between gap-x-3 gap-y-2 md:gap-3">

          {/* Logo */}
          <Link to="/" className="shrink-0">
            <img
              src={logo}
              alt="OLIKH Mart"
              className="w-12 h-12 md:w-16 md:h-16 object-contain"
            />
          </Link>

          {/* Search Bar */}
          <div className="w-full order-3 md:order-none md:flex-1 md:max-w-2xl md:min-w-0">
            <div className="neo-input flex items-center gap-2 px-3 md:px-4 py-3">
              <Search
                size={20}
                className="text-[#100a0a] shrink-0"
              />

              <input
                type="text"
                placeholder="Search wall decor..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full min-w-0 bg-transparent outline-none text-xs md:text-sm text-[#100a0a] placeholder:text-[#100a0a]"
              />
            </div>
          </div>

          {/* Wishlist, Cart & More */}
          <div className="flex items-center gap-4 md:gap-6 shrink-0">

            {/* Wishlist */}
            <button
              onClick={() => alert("Your Wishlist is coming soon!")}
              className="flex flex-col items-center gap-1 text-[#100a0a] hover:!bg-transparent hover:!text-[#27A5C8] hover:!transform-none transition-none"
              aria-label="Wishlist"
            >
              <Heart size={23} strokeWidth={1.8} />
              <span className="text-[10px] md:text-xs">
                Wishlist
              </span>
            </button>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative flex flex-col items-center gap-1 text-[#100a0a] hover:text-[#27A5C8] transition-colors"
              aria-label={`Shopping Cart, ${cartCount} items`}
            >
              <ShoppingCart size={23} strokeWidth={1.8} />

              <span className="absolute -top-2 -right-2 bg-[#27A5C8] text-white min-w-4 h-4 px-1 rounded-full text-[10px] flex items-center justify-center">
                {cartCount}
              </span>

              <span className="text-[10px] md:text-xs">
                Cart
              </span>
            </Link>

            {/* More Menu */}
            <div
              className="relative md:translate-x-3"
              onMouseEnter={() => setMenuOpen(true)}
              onMouseLeave={() => setMenuOpen(false)}
            >
              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                className="flex flex-col items-center gap-1 text-[#100a0a] hover:!bg-transparent hover:!text-[#27A5C8] hover:!transform-none transition-none"
                aria-label="More menu"
                aria-expanded={menuOpen}
              >
                <Menu size={23} />
                <span className="text-[10px] md:text-xs">
                  More
                </span>
              </button>

              {/* Dropdown */}
              {menuOpen && (
                <div className="absolute right-0 top-full mt-0 w-48 bg-white border border-gray-200 rounded-xl p-3 shadow-lg">

                  <p className="text-xs text-[#604532] px-3 py-2 font-semibold">
                    EXPLORE OLIKH
                  </p>

                  <Link
                    to="/about"
                    onClick={() => setMenuOpen(false)}
                    className="block px-3 py-3 rounded-lg text-sm text-[#100A0A] hover:text-[#27A5C8] transition-colors"
                  >
                    About Us
                  </Link>

                  <Link
                    to="/contact"
                    onClick={() => setMenuOpen(false)}
                    className="block px-3 py-3 rounded-lg text-sm text-[#100A0A] hover:text-[#27A5C8] transition-colors"
                  >
                    Contact Us
                  </Link>

                </div>
              )}
            </div>

          </div>
        </div>
      </header>
    </div>
  );
}

export default Navbar;
