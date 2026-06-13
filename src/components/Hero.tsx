import React from "react";
import { ArrowRight, ShieldCheck, Truck, RefreshCw } from "lucide-react";

export const Hero: React.FC = () => {
  const handleCtaClick = () => {
    const target = document.getElementById("products-section");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative w-full overflow-hidden bg-black">
      {/* Background Image Container */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="/images/hero_athlete.png"
          alt="Professional Athlete Sprinting"
          className="w-full h-full object-cover object-center md:object-right opacity-70 md:opacity-85"
        />
        {/* Advanced Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent md:bg-gradient-to-r md:from-zinc-950 md:via-zinc-950/60 md:to-transparent" />
      </div>

      {/* Hero Content Area */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 md:pt-48 md:pb-36 flex flex-col justify-center min-h-[80vh]">
        <div className="max-w-xl text-left space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neon-lime/10 border border-neon-lime/30 text-neon-lime text-xs font-black tracking-widest uppercase animate-bounce">
            <span className="flex h-2 w-2 rounded-full bg-neon-lime animate-ping" />
            V-Carbon Series Active
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-tight text-white leading-none font-display">
            Elevate Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-lime to-white glow-text">
              Performance
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-zinc-300 text-base sm:text-lg leading-relaxed font-light">
            Engineered for champions. Discover our new high-precision line of athletic footwear, compression apparel, and smart training gear.
          </p>

          {/* CTA Button */}
          <div className="pt-4 flex flex-wrap gap-4">
            <button
              id="hero-cta"
              onClick={handleCtaClick}
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-neon-lime text-black font-black uppercase text-sm tracking-wider rounded-lg hover:bg-white hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_0_30px_rgba(197,249,34,0.3)] hover:shadow-[0_0_35px_rgba(255,255,255,0.4)] cursor-pointer"
            >
              Shop New Arrivals
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>

      {/* Trust Badges Bar */}
      <div className="relative border-y border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 divide-y sm:divide-y-0 sm:divide-x divide-zinc-800">
            {/* Trust Item 1 */}
            <div className="flex items-center justify-center gap-4 py-2 sm:py-0 px-4">
              <div className="p-3 rounded-full bg-zinc-900 text-neon-lime">
                <Truck className="w-6 h-6" />
              </div>
              <div className="text-left">
                <p className="text-white font-bold text-sm tracking-wide uppercase font-display">Free Express Shipping</p>
                <p className="text-zinc-400 text-xs mt-0.5">On all orders over $150</p>
              </div>
            </div>

            {/* Trust Item 2 */}
            <div className="flex items-center justify-center gap-4 py-2 sm:py-0 px-4">
              <div className="p-3 rounded-full bg-zinc-900 text-neon-lime">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="text-left">
                <p className="text-white font-bold text-sm tracking-wide uppercase font-display">Lifetime Performance Guarantee</p>
                <p className="text-zinc-400 text-xs mt-0.5">Tested for ultimate durability</p>
              </div>
            </div>

            {/* Trust Item 3 */}
            <div className="flex items-center justify-center gap-4 py-2 sm:py-0 px-4">
              <div className="p-3 rounded-full bg-zinc-900 text-neon-lime">
                <RefreshCw className="w-6 h-6" />
              </div>
              <div className="text-left">
                <p className="text-white font-bold text-sm tracking-wide uppercase font-display">30-Day Hassle-Free Returns</p>
                <p className="text-zinc-400 text-xs mt-0.5">No questions asked return policy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
