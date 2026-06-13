import React from "react";
import { useCart } from "../context/CartContext";
import { X, Trash2, Plus, Minus, ShoppingBag, ShieldCheck } from "lucide-react";

export const CartDrawer: React.FC = () => {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
  } = useCart();

  if (!isCartOpen) return null;

  const shippingThreshold = 150;
  const shippingCost = cartTotal >= shippingThreshold || cartTotal === 0 ? 0 : 15;
  const taxRate = 0.08; // 8% sales tax
  const tax = cartTotal * taxRate;
  const finalTotal = cartTotal + shippingCost + tax;

  const freeShippingProgress = Math.min((cartTotal / shippingThreshold) * 100, 100);
  const neededForFreeShipping = shippingThreshold - cartTotal;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        {/* Drawer Panel */}
        <div className="w-screen max-w-md transform transition-all duration-500 ease-in-out glass-panel border-l border-zinc-800/80 text-white flex flex-col h-full shadow-[0_0_50px_rgba(0,0,0,0.8)]">
          {/* Header */}
          <div className="p-6 border-b border-zinc-800/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-6 h-6 text-neon-lime" />
              <h2 className="text-xl font-black uppercase tracking-wide font-display">Your Cart</h2>
            </div>
            <button
              id="close-cart-btn"
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator (High-Conversion) */}
          {cartItems.length > 0 && (
            <div className="px-6 py-4 bg-zinc-900/50 border-b border-zinc-800/50">
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider mb-2">
                <span>
                  {neededForFreeShipping > 0
                    ? `Add $${neededForFreeShipping.toFixed(2)} more for FREE shipping!`
                    : "🎉 You qualify for FREE shipping!"}
                </span>
                <span className="text-neon-lime">{Math.round(freeShippingProgress)}%</span>
              </div>
              <div className="w-full h-1.5 bg-zinc-850 rounded-full overflow-hidden">
                <div
                  className="h-full bg-neon-lime transition-all duration-500 ease-out"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                <div className="p-6 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-600 animate-pulse">
                  <ShoppingBag className="w-16 h-16" />
                </div>
                <div>
                  <h3 className="text-lg font-bold uppercase tracking-wide font-display">Cart is Empty</h3>
                  <p className="text-zinc-500 text-sm mt-1 font-light">
                    Add high-performance gear to unlock your potential.
                  </p>
                </div>
                <button
                  id="continue-shopping-btn"
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-3 bg-white text-black font-black uppercase text-xs tracking-wider rounded-lg hover:bg-neon-lime transition-all duration-300 cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.product.id}
                  className="flex items-center gap-4 bg-zinc-900/40 p-4 rounded-xl border border-zinc-850 hover:border-zinc-800 transition-colors"
                >
                  {/* Thumbnail */}
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover object-center rounded-lg bg-zinc-950 border border-zinc-800 flex-shrink-0"
                  />

                  {/* Item Details */}
                  <div className="flex-1 space-y-1">
                    <span className="text-[10px] font-bold text-neon-lime uppercase tracking-widest block">
                      {item.product.category}
                    </span>
                    <h4 className="text-sm font-bold text-white font-display line-clamp-1">
                      {item.product.name}
                    </h4>
                    <p className="text-sm font-black text-zinc-300 font-display">
                      ${item.product.price.toFixed(2)}
                    </p>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center bg-zinc-950 rounded-lg border border-zinc-800">
                        <button
                          id={`qty-minus-${item.product.id}`}
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-1.5 hover:text-neon-lime text-zinc-400 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold px-2 w-6 text-center text-white font-mono">
                          {item.quantity}
                        </span>
                        <button
                          id={`qty-plus-${item.product.id}`}
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-1.5 hover:text-neon-lime text-zinc-400 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        id={`remove-item-${item.product.id}`}
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-zinc-500 hover:text-red-400 transition-colors p-1.5 cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Checkout & Summary Block */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-zinc-800/80 bg-zinc-950/60 space-y-4">
              <div className="space-y-2 text-sm text-zinc-400">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-white font-bold">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-white font-bold">
                    {shippingCost === 0 ? (
                      <span className="text-neon-lime uppercase text-xs font-black">Free</span>
                    ) : (
                      `$${shippingCost.toFixed(2)}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Est. Sales Tax (8%)</span>
                  <span className="text-white font-bold">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base text-white pt-2 border-t border-zinc-850 font-bold font-display">
                  <span>Total</span>
                  <span className="text-neon-lime font-black">${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout actions */}
              <div className="space-y-2 pt-2">
                <button
                  id="checkout-btn"
                  onClick={() => alert("Checkout integration coming soon!")}
                  className="w-full py-4 bg-neon-lime text-black font-black uppercase tracking-wider text-sm rounded-lg hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(197,249,34,0.2)] cursor-pointer"
                >
                  Proceed to Checkout
                </button>
                <div className="flex gap-2 justify-between items-center text-xs">
                  <button
                    id="clear-cart-btn"
                    onClick={clearCart}
                    className="text-zinc-500 hover:text-white transition-colors cursor-pointer"
                  >
                    Clear All Items
                  </button>
                  <span className="flex items-center gap-1 text-zinc-500">
                    <ShieldCheck className="w-3.5 h-3.5 text-neon-lime" />
                    Secure Checkout
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
