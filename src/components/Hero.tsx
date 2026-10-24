import React from 'react';
import { useStore } from '../context/StoreContext';
import { ArrowRight, Sparkles, Shield, Truck, RefreshCw, Feather } from 'lucide-react';
import { SVG_TEE_ACID_WASH, SVG_HOODIE_NAVY } from '../utils/streetwearImages';

export const Hero: React.FC = () => {
  const { setSelectedProduct, products, setActiveCategory } = useStore();

  const handleShopClick = (cat?: string) => {
    if (cat) {
      setActiveCategory(cat as any);
    }
    const shop = document.getElementById('shop');
    if (shop) {
      shop.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const heroFeaturedProduct = products[0];

  return (
    <section className="relative overflow-hidden bg-[#09090b] pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-white/5">
      {/* Subtle radial ambient atmosphere */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-blue-950/20 via-zinc-800/10 to-transparent blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Campaign Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Brand Manifesto & Primary CTAs (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-start z-10">
            {/* Founders Brand Kicker (Clean unboxed text, no pills) */}
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-zinc-400 uppercase mb-4">
              <span>VEDANTH &amp; RUTHVIK</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span className="text-zinc-300">DROP 01 // AUTUMN 2026</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span className="text-zinc-300">BENGALURU</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase leading-[1.05] text-balance">
              DEFINE YOUR <span className="text-gradient-silver">LEGACY.</span>
            </h1>

            {/* Subtitle with measure */}
            <p className="mt-5 text-base sm:text-lg text-zinc-400 max-w-xl font-normal leading-relaxed">
              Engineered with uncompromising density. Ultra-heavyweight 240–400 GSM French Terry cotton, architectural drop-shoulder silhouettes, and raw streetwear aesthetics crafted for those who build their own path.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <button
                onClick={() => handleShopClick()}
                className="w-full sm:w-auto px-7 py-3.5 bg-white hover:bg-zinc-200 text-black font-bold text-xs uppercase tracking-widest rounded-md transition-all flex items-center justify-center gap-2.5 shadow-lg shadow-white/5 active:scale-98"
              >
                <span>Shop The Collection</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => handleShopClick('Heavyweight Hoodies')}
                className="w-full sm:w-auto px-7 py-3.5 bg-[#141418] hover:bg-[#1f1f26] text-white font-semibold text-xs uppercase tracking-widest border border-white/10 rounded-md transition-all flex items-center justify-center gap-2"
              >
                <span>Heavy Hoodies</span>
              </button>
            </div>

            {/* Live Drop Info */}
            <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap items-center gap-6 text-xs text-zinc-400 font-mono">
              <div>
                <span className="text-zinc-400 block text-[10px] tracking-wider uppercase font-sans">Fabric Standard</span>
                <span className="text-white font-medium">100% Combed Terry Cotton</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-white/10" />
              <div>
                <span className="text-zinc-400 block text-[10px] tracking-wider uppercase font-sans">Weight Profile</span>
                <span className="text-white font-medium">240 – 400 GSM Heavyweight</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-white/10" />
              <div>
                <span className="text-zinc-400 block text-[10px] tracking-wider uppercase font-sans">Dispatch Hub</span>
                <span className="text-white font-medium">Bengaluru 24hr Dispatch</span>
              </div>
            </div>
          </div>

          {/* Right Column: Featured Hero Streetwear Visual (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none group">
              {/* Outer Card with Hairline Border */}
              <div className="relative rounded-2xl overflow-hidden bg-[#121217] border border-white/10 shadow-2xl transition-all duration-300 group-hover:border-white/20">
                <div className="aspect-[4/5] w-full relative bg-[#0d0d10] flex items-center justify-center overflow-hidden">
                  <img
                    src={SVG_TEE_ACID_WASH}
                    alt="VIK Legacy Acid Wash Oversized Tee"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />

                  {/* Scrim Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent opacity-80" />

                  {/* In-Card Floating Action */}
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                    <div>
                      <div className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                        Drop 01 Highlight
                      </div>
                      <div className="text-lg font-bold text-white uppercase tracking-tight">
                        Legacy Acid Wash Tee
                      </div>
                      <div className="text-sm font-semibold text-zinc-200 font-mono mt-0.5">
                        ₹1,499 <span className="text-xs text-zinc-500 line-through ml-1">₹2,499</span>
                      </div>
                    </div>

                    <button
                      onClick={() => heroFeaturedProduct && setSelectedProduct(heroFeaturedProduct)}
                      className="px-3 py-1.5 bg-white text-black text-xs font-bold uppercase tracking-wider rounded transition-transform active:scale-95 hover:bg-zinc-200"
                    >
                      Quick View
                    </button>
                  </div>
                </div>
              </div>

              {/* Decorative Secondary Mini Preview */}
              <div className="hidden sm:flex absolute -bottom-6 -left-6 bg-[#16161c] border border-white/10 rounded-xl p-3 shadow-2xl items-center gap-3 max-w-[200px]">
                <img
                  src={SVG_HOODIE_NAVY}
                  alt="Origins Hoodie Preview"
                  className="w-12 h-14 object-cover rounded bg-[#09090b]"
                />
                <div>
                  <div className="text-[10px] font-mono text-zinc-400 uppercase">Origins 400 GSM</div>
                  <div className="text-xs font-bold text-white">Navy Boxy</div>
                  <div className="text-[11px] font-mono text-zinc-300">₹2,899</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Proof & Trust Strip Below Hero */}
        <div className="mt-14 pt-8 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
          <div className="flex items-start gap-3">
            <Feather className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">240–400 GSM Heavy</div>
              <div className="text-xs text-zinc-400 mt-0.5 leading-snug">Super-combed French Terry cotton</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Truck className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">Pan-India Express</div>
              <div className="text-xs text-zinc-400 mt-0.5 leading-snug">Delhivery Air 3–5 days delivery</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <RefreshCw className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">7-Day Easy Returns</div>
              <div className="text-xs text-zinc-400 mt-0.5 leading-snug">Doorstep pickup &amp; size exchanges</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">Verified Originals</div>
              <div className="text-xs text-zinc-400 mt-0.5 leading-snug">By Vedanth &amp; Ruthvik in Bengaluru</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
