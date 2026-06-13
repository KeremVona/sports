import React from "react";
import { PRODUCTS } from "../data";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  activeCategory,
  setActiveCategory,
}) => {
  const filteredProducts = PRODUCTS.filter((product) => {
    if (activeCategory === "All") return true;
    return product.category.toLowerCase() === activeCategory.toLowerCase();
  });

  const categories = ["All", "Apparel", "Footwear", "Equipment"];

  return (
    <section id="products-section" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-zinc-950 scroll-mt-20">
      {/* Section Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-zinc-800/80">
        <div className="space-y-3 text-left">
          <span className="text-neon-lime text-xs font-black tracking-widest uppercase block">
            The Catalog
          </span>
          <h2 className="text-3xl sm:text-4xl font-black uppercase text-white font-display">
            Shop Performance Gear
          </h2>
          <p className="text-zinc-400 text-sm font-light">
            Showing high-precision gear engineered for intense physical training.
          </p>
        </div>

        {/* Local category filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`filter-btn-${cat.toLowerCase()}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs font-black uppercase tracking-wider rounded-lg transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? "bg-neon-lime text-black shadow-[0_0_15px_rgba(197,249,34,0.2)]"
                  : "bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="animate-fade-in transition-all duration-500"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-zinc-900/20 border border-zinc-800/50 rounded-2xl">
          <p className="text-zinc-400 font-light">No products found in this category.</p>
        </div>
      )}
    </section>
  );
};
