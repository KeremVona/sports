import React from "react";
import { CATEGORIES } from "../data";
import { Shirt, Footprints, Dumbbell, ArrowUpRight } from "lucide-react";

interface CategoriesProps {
  setActiveCategory: (category: string) => void;
}

export const Categories: React.FC<CategoriesProps> = ({ setActiveCategory }) => {
  const getCategoryIcon = (categoryName: string) => {
    switch (categoryName.toLowerCase()) {
      case "apparel":
        return <Shirt className="w-8 h-8" />;
      case "footwear":
        return <Footprints className="w-8 h-8" />;
      case "equipment":
        return <Dumbbell className="w-8 h-8" />;
      default:
        return <Dumbbell className="w-8 h-8" />;
    }
  };

  const handleCategoryClick = (categoryName: string) => {
    setActiveCategory(categoryName);
    const target = document.getElementById("products-section");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-zinc-950">
      {/* Section Title */}
      <div className="text-center space-y-4 mb-16">
        <span className="text-neon-lime text-xs font-black tracking-widest uppercase block">
          Gear Up
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase text-white font-display">
          Featured Categories
        </h2>
        <div className="w-16 h-1 bg-neon-lime mx-auto rounded-full" />
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {CATEGORIES.map((category) => (
          <div
            key={category.id}
            id={`category-card-${category.name.toLowerCase()}`}
            onClick={() => handleCategoryClick(category.name)}
            className="group relative h-96 rounded-2xl overflow-hidden glass-panel border border-zinc-800 cursor-pointer transition-all duration-500 hover:border-neon-lime/50 hover:shadow-[0_0_30px_rgba(197,249,34,0.15)] flex flex-col justify-end p-8"
          >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover object-center opacity-40 group-hover:scale-110 group-hover:opacity-50 transition-all duration-700 ease-out"
              />
              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
            </div>

            {/* Icon & Details */}
            <div className="relative z-10 space-y-4">
              {/* Category Icon */}
              <div className="inline-flex p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 text-neon-lime group-hover:bg-neon-lime group-hover:text-black group-hover:scale-110 transition-all duration-500 ease-out shadow-lg">
                {getCategoryIcon(category.name)}
              </div>

              {/* Title & Items Count */}
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-black uppercase text-white tracking-wide font-display">
                    {category.name}
                  </h3>
                  <ArrowUpRight className="w-6 h-6 text-zinc-400 group-hover:text-neon-lime group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                </div>
                <p className="text-zinc-400 text-sm mt-1 leading-relaxed">
                  {category.description}
                </p>
              </div>

              {/* Action Button Link */}
              <div className="pt-2 border-t border-zinc-900 flex justify-between items-center text-xs font-bold tracking-wider uppercase">
                <span className="text-zinc-500 group-hover:text-zinc-300 transition-colors">
                  {category.itemCount} Items
                </span>
                <span className="text-neon-lime opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Shop Collection &rarr;
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
