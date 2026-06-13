import React, { useState } from "react";
import { Mail, Send, Flame } from "lucide-react";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo & About */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-neon-lime text-black p-2 rounded-lg font-black tracking-tighter flex items-center justify-center transform skew-x-[-10deg]">
                <Flame className="w-5 h-5 fill-current" />
              </div>
              <span className="text-xl font-black tracking-tight text-white font-display">
                APEX<span className="text-neon-lime">ATHLETICS</span>
              </span>
            </div>
            <p className="text-zinc-400 text-sm font-light leading-relaxed">
              We design and engineer high-performance sports apparel, footwear, and equipment for elite athletes who refuse to compromise on speed, strength, and style.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
              <a href="#" className="p-2.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-neon-lime hover:border-neon-lime transition-all duration-300" aria-label="Instagram">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="p-2.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-neon-lime hover:border-neon-lime transition-all duration-300" aria-label="Facebook">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#" className="p-2.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-neon-lime hover:border-neon-lime transition-all duration-300" aria-label="YouTube">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
                  <polygon points="10 15 15 12 10 9" fill="currentColor" />
                </svg>
              </a>
              <a href="#" className="p-2.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-neon-lime hover:border-neon-lime transition-all duration-300" aria-label="Twitter">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links: Customer Service */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-6 font-display border-b border-zinc-900 pb-2">
              Customer Service
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a href="#" className="text-zinc-400 hover:text-neon-lime transition-colors">
                  Contact Support
                </a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 hover:text-neon-lime transition-colors">
                  Track Your Order
                </a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 hover:text-neon-lime transition-colors">
                  Shipping & Delivery
                </a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 hover:text-neon-lime transition-colors">
                  Returns & Exchanges
                </a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 hover:text-neon-lime transition-colors">
                  Size Guide
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links: About Us */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-6 font-display border-b border-zinc-900 pb-2">
              About Apex
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a href="#" className="text-zinc-400 hover:text-neon-lime transition-colors">
                  Our Science & Design
                </a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 hover:text-neon-lime transition-colors">
                  Sustainability Initiative
                </a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 hover:text-neon-lime transition-colors">
                  Careers at APEX
                </a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 hover:text-neon-lime transition-colors">
                  Press & Media Kit
                </a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 hover:text-neon-lime transition-colors">
                  Store Locator
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="space-y-6">
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-6 font-display border-b border-zinc-900 pb-2">
              Join the Squad
            </h3>
            <p className="text-zinc-400 text-sm font-light leading-relaxed">
              Subscribe to get exclusive access to drop notifications, elite training advice, and member-only promotions.
            </p>

            {isSubscribed ? (
              <div className="p-4 bg-neon-lime/10 border border-neon-lime/30 text-neon-lime rounded-xl text-xs font-bold flex items-center justify-between">
                <span>⚡ Welcome to the APEX athlete squad!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <div className="relative flex-1">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-neon-lime/60 transition-all font-light"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-3 bg-neon-lime text-black font-black uppercase rounded-lg hover:bg-white transition-all duration-300 flex items-center justify-center cursor-pointer"
                  aria-label="Subscribe"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Compliance Bar */}
        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-500">
          <p>&copy; {new Date().getFullYear()} APEX Athletics Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-zinc-300 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-zinc-300 transition-colors">
              Terms of Use
            </a>
            <a href="#" className="hover:text-zinc-300 transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
