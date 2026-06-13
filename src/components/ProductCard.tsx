import React from "react";
import type { Product } from "../data";
import { useCart } from "../context/CartContext";
import { Star, ShoppingCart } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const getBadgeStyle = (badge?: string) => {
    switch (badge) {
      case "NEW":
        return "bg-cyan-500 text-black";
      case "HOT":
        return "bg-red-500 text-white";
      case "SALE":
        return "bg-neon-lime text-black";
      case "LIMIT-ED":
        return "bg-purple-600 text-white";
      default:
        return "";
    }
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative flex flex-col bg-zinc-900/40 border border-zinc-800/80 rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:border-neon-lime/40 hover:shadow-[0_10px_30px_rgba(197,249,34,0.08)]"
    >
      {/* Product Image Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-zinc-950">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/20 via-transparent to-transparent" />

        {/* Badge */}
        {product.badge && (
          <span
            className={`absolute top-4 left-4 text-[10px] font-black tracking-widest uppercase px-2.5 py-1 rounded-md shadow-md ${getBadgeStyle(
              product.badge
            )}`}
          >
            {product.badge}
          </span>
        )}
      </div>

      {/* Product Information */}
      <div className="flex-1 p-6 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span className="font-semibold uppercase tracking-wider text-neon-lime/80">
              {product.category}
            </span>
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-neon-lime text-neon-lime" />
              <span className="text-zinc-200 font-bold">{product.rating}</span>
              <span className="text-zinc-500">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-white group-hover:text-neon-lime transition-colors duration-300 font-display line-clamp-1">
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-zinc-400 text-sm font-light leading-relaxed line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Pricing and Action */}
        <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between gap-4">
          <div className="flex flex-col">
            {product.originalPrice && (
              <span className="text-xs text-zinc-500 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
            <span className="text-xl font-black text-white font-display">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <button
            id={`add-to-cart-${product.id}`}
            onClick={() => addToCart(product)}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-zinc-900 border border-zinc-800 hover:border-neon-lime hover:bg-neon-lime hover:text-black hover:shadow-[0_0_15px_rgba(197,249,34,0.25)] text-white text-xs font-black tracking-wider uppercase rounded-lg transition-all duration-300 cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" />
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
};
