import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const AboutSection: React.FC = () => {
  const { setActiveCategory } = useStore();

  const handleShop = () => {
    setActiveCategory('All');
    const shop = document.getElementById('shop');
    if (shop) shop.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="py-20 bg-[#0c0c0f] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="text-xs font-semibold tracking-[0.25em] text-zinc-400 uppercase">
            THE MANIFESTO
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-tight mt-2 leading-tight">
            Built by Vedanth &amp; Ruthvik.<br />
            <span className="text-gradient-silver">Define Your Legacy.</span>
          </h2>
        </div>

        {/* Story Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Text Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
            <p>
              VIK CLOTHING was conceived in Bengaluru out of sheer frustration with the Indian streetwear landscape. Everywhere you looked, brands were selling thin 160 GSM polyester blends, mass-printed fast fashion graphics that flaked off after two washes, and awkward ill-fitting cuts masquerading as "oversized."
            </p>

            <p>
              Founders <strong className="text-white font-semibold">Vedanth and Ruthvik</strong> set out with a relentless rule: <em className="text-white font-medium not-italic">"If it's not heavy enough to hold its boxy silhouette on a monsoon evening in Bengaluru, we will not manufacture it."</em>
            </p>

            <p>
              We spent months sourcing custom-milled 240 GSM to 400 GSM super-combed French Terry cotton across South India. We engineered signature dropped shoulders, double-stitched reinforced neck ribbing with Lycra memory, and tactile chrome screen finishes that elevate your everyday presence.
            </p>

            {/* 3 Pillars */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/5">
              <div>
                <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                  01. Pure Density
                </div>
                <div className="text-xs text-zinc-400 mt-1 leading-snug">
                  240 to 400 GSM heavyweight cotton. No sheer fabrics, no flimsy blends.
                </div>
              </div>

              <div>
                <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                  02. Signature Silhouette
                </div>
                <div className="text-xs text-zinc-400 mt-1 leading-snug">
                  Precision dropped shoulders and clean boxy drapes cut specifically for young adults.
                </div>
              </div>

              <div>
                <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                  03. Made in India
                </div>
                <div className="text-xs text-zinc-400 mt-1 leading-snug">
                  Crafted locally, dispatched globally. 100% plastic-free recycled packaging.
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={handleShop}
                className="px-6 py-3 bg-white text-black font-bold text-xs uppercase tracking-widest rounded hover:bg-zinc-200 transition-colors inline-flex items-center gap-2"
              >
                <span>Explore Drop 01</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Brand Anchor Column (5 cols) */}
          <div className="lg:col-span-5 bg-[#14141a] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <div>
                <div className="text-xs font-mono text-zinc-400 uppercase">Design Studio</div>
                <div className="text-sm font-bold text-white uppercase">Bengaluru, Karnataka</div>
              </div>
              <div className="text-right">
                <div className="text-xs font-mono text-zinc-400 uppercase">Established</div>
                <div className="text-sm font-bold text-white font-mono">2026</div>
              </div>
            </div>

            <blockquote className="text-sm italic text-zinc-300 border-l-2 border-white/30 pl-4 py-1 leading-relaxed">
              "We didn't build VIK to be another trend brand that fades next summer. We built it so that every time you pull on a hoodie or tee, you remember who you are and where you're heading."
            </blockquote>

            <div className="flex items-center gap-3 pt-2">
              <div className="w-10 h-10 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center font-black text-xs text-white">
                VR
              </div>
              <div>
                <div className="text-xs font-bold text-white uppercase">Vedanth &amp; Ruthvik</div>
                <div className="text-[11px] text-zinc-400">Founders &amp; Creative Directors, VIK CLOTHING</div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
