import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { ShoppingCart, Menu, X, Flame } from "lucide-react";

interface NavbarProps {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeCategory, setActiveCategory }) => {
  const { setIsCartOpen, cartCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = ["All", "Apparel", "Footwear", "Equipment"];

  const handleNavClick = (category: string) => {
    setActiveCategory(category);
    setIsMobileMenuOpen(false);
    
    // Smooth scroll to product grid
    const target = document.getElementById("products-section");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="sticky top-0 z-40 w-full glass-panel border-b border-zinc-800/80 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick("All")}>
            <div className="bg-neon-lime text-black p-2 rounded-lg font-black tracking-tighter flex items-center justify-center transform skew-x-[-10deg]">
              <Flame className="w-6 h-6 fill-current" />
            </div>
            <span className="text-2xl font-black tracking-tight text-white font-display">
              APEX<span className="text-neon-lime">ATHLETICS</span>
            </span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item}
                id={`nav-link-${item.toLowerCase()}`}
                onClick={() => handleNavClick(item)}
                className={`text-sm font-semibold tracking-wide uppercase transition-all duration-300 cursor-pointer ${
                  (activeCategory === item)
                    ? "text-neon-lime border-b-2 border-neon-lime pb-1"
                    : "text-zinc-400 hover:text-white pb-1"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            {/* Cart Trigger */}
            <button
              id="cart-trigger"
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-neon-lime hover:border-neon-lime transition-all duration-300 cursor-pointer"
              aria-label="Open Cart"
            >
              <ShoppingCart className="w-5.5 h-5.5" />
              {cartCount > 0 && (
                <span 
                  id="cart-badge"
                  className="absolute -top-1 -right-1 bg-neon-lime text-black text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full animate-pulse border-2 border-zinc-950"
                >
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              id="mobile-menu-trigger"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-zinc-950/95 border-b border-zinc-800 px-4 pt-2 pb-6 space-y-3">
          {navItems.map((item) => (
            <button
              key={item}
              id={`mobile-nav-link-${item.toLowerCase()}`}
              onClick={() => handleNavClick(item)}
              className={`block w-full text-left px-4 py-3 rounded-lg text-base font-bold uppercase tracking-wider transition-colors duration-200 cursor-pointer ${
                activeCategory === item
                  ? "bg-zinc-900 text-neon-lime border-l-4 border-neon-lime"
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};
