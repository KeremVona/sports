import { useState } from "react";
import { CartProvider } from "./context/CartContext";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Categories } from "./components/Categories";
import { ProductGrid } from "./components/ProductGrid";
import { Footer } from "./components/Footer";
import { CartDrawer } from "./components/CartDrawer";

function AppContent() {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-between selection:bg-neon-lime selection:text-black">
      <div>
        {/* Sticky Header Navigation */}
        <Navbar activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
        
        {/* Immersive Hero Header */}
        <Hero />
        
        {/* Featured Categories (3-column cards) */}
        <Categories setActiveCategory={setActiveCategory} />
        
        {/* Filterable Dynamic Product Grid (4 cards display) */}
        <ProductGrid activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      </div>

      {/* Structured Footer & Newsletter Sign-up */}
      <Footer />

      {/* Side Slide-over Shopping Cart Drawer */}
      <CartDrawer />
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;
