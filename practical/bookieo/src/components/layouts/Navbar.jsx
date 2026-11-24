import { ShoppingBag, Search, Heart, ShoppingCart, User } from "lucide-react";
import { Link } from "react-router";

// Nav Links
const navLinks = ["Home", "Shop", "Categories", "Deals", "About"];

export default function Navbar() {
  return (
    <header className="w-full bg-white border-b border-stone-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#8c6d53] flex items-center justify-center text-white">
            <ShoppingBag className="w-4 h-4" />
          </div>
          <span className="text-xl font-bold text-stone-900 tracking-tight">
            ShopMate
          </span>
        </a>
        {/* NavLinks */}
        <nav className="hidden sm:inline-flex text-center justify-center gap-x-3.5 items-center grow self-center">
          {navLinks.map((link) => (
            <Link
              key={link}
              to={link === "Home" ? "/" : link}
              className="text-stone-500 hover:text-stone-900 transition-colors"
            >
              {link}
            </Link>
          ))}
        </nav>
        {/* Utility Icons */}
        <div className="flex items-center gap-5 text-stone-700">
          <button
            aria-label="Search"
            className="hover:text-[#8c6d53] transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            aria-label="Wishlist"
            className="hover:text-[#8c6d53] transition-colors"
          >
            <Heart className="w-5 h-5" />
          </button>
          <button
            aria-label="Cart"
            className="relative hover:text-[#8c6d53] transition-colors"
          >
            <Link to={"/cart"}>
              <ShoppingCart className="w-5 h-5" />
            </Link>
            <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-[#8c6d53] text-white text-[10px] font-bold flex items-center justify-center">
              3
            </span>
          </button>
          <button
            aria-label="Account"
            className="hover:text-[#8c6d53] transition-colors"
          >
            <Link to={"/profile"}>
              <User className="w-5 h-5" />
            </Link>
          </button>
        </div>
      </div>
    </header>
  );
}
