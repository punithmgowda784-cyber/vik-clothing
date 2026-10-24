import React from 'react';
import { useStore } from '../context/StoreContext';
import { ArrowUp, ShieldCheck, SlidersHorizontal, MessageSquare, Compass, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  const {
    setActiveCategory,
    setIsAdminOpen,
    setIsOrderTrackingOpen,
    setIsPoliciesOpen,
    setIsDeploymentGuideOpen,
  } = useStore();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryClick = (category: string) => {
    setActiveCategory(category as any);
    const shop = document.getElementById('shop');
    if (shop) shop.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070709] border-t border-white/5 text-zinc-400 text-xs">
      {/* Upper Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Col 1 & 2: Brand & Tagline */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
                VIK CLOTHING
              </span>
              <span className="text-[10px] font-semibold tracking-[0.25em] text-zinc-400 uppercase mt-0.5">
                VEDANTH &amp; RUTHVIK
              </span>
            </div>

            <p className="text-zinc-400 text-xs sm:text-sm max-w-sm leading-relaxed font-normal">
              Defining the vanguard of Indian streetwear with 240–400 GSM heavyweight French Terry cotton, drop-shoulder geometry, and raw luxury aesthetics. Designed and crafted in Bengaluru.
            </p>

            <div className="pt-2 text-xs font-mono text-zinc-400">
              <span className="text-white font-bold">TAGLINE:</span> DEFINE YOUR LEGACY
            </div>
          </div>

          {/* Col 3: Collections */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Collections
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleCategoryClick('All')}
                  className="hover:text-white transition-colors"
                >
                  All Streetwear Drops
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('Oversized Tees')}
                  className="hover:text-white transition-colors"
                >
                  Oversized Tees (260 GSM)
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('Heavyweight Hoodies')}
                  className="hover:text-white transition-colors"
                >
                  Heavy Hoodies (400 GSM)
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('Sweatshirts')}
                  className="hover:text-white transition-colors"
                >
                  French Terry Sweatshirts
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('Cargo & Bottoms')}
                  className="hover:text-white transition-colors"
                >
                  Tactical Cargo Pants
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('Accessories')}
                  className="hover:text-white transition-colors"
                >
                  Headwear &amp; Caps
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Customer Services & Policies */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Client Care
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => setIsOrderTrackingOpen(true)}
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <Compass className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Delhivery Order Tracking</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsPoliciesOpen('shipping')}
                  className="hover:text-white transition-colors"
                >
                  Shipping &amp; Pan-India Delivery
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsPoliciesOpen('returns')}
                  className="hover:text-white transition-colors"
                >
                  7-Day Doorstep Returns
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsPoliciesOpen('privacy')}
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsPoliciesOpen('terms')}
                  className="hover:text-white transition-colors"
                >
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Brand Operations & Admin */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Studio &amp; Systems
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => setIsAdminOpen(true)}
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-zinc-300 font-semibold"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Admin Product Manager</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsDeploymentGuideOpen(true)}
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <Globe className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Production Launch Guide</span>
                </button>
              </li>
              <li>
                <a
                  href="https://wa.me/919876543210?text=Hi%20VIK%20Clothing%2C%20I%20have%20an%20enquiry!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  <span>WhatsApp Business (+91)</span>
                </a>
              </li>
              <li className="pt-2 text-zinc-400 font-mono text-[11px]">
                Studio: Indiranagar, Bengaluru
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar: Copyright & Back to Top */}
      <div className="border-t border-white/5 bg-[#050507] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="text-[11px] text-zinc-400 font-mono">
            © {new Date().getFullYear()} VIK CLOTHING. All rights reserved. Created by Vedanth &amp; Ruthvik.
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[11px] font-mono text-zinc-400">
              PAN-INDIA EXPRESS FULFILLMENT
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded bg-[#121216] border border-white/10 hover:border-white/30 text-zinc-400 hover:text-white transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
