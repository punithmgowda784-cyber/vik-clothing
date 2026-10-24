import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { ShoppingBag, Heart, Search, SlidersHorizontal, Menu, X, ArrowUpRight, Compass, ShieldCheck } from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    cartCount,
    wishlist,
    setIsCartOpen,
    setIsAdminOpen,
    setIsOrderTrackingOpen,
    setIsDeploymentGuideOpen,
    searchQuery,
    setSearchQuery,
    setActiveCategory,
  } = useStore();

  const { isInstallable, install, isInstalled } = usePWAInstall();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  const handleNavClick = (sectionId: string, category?: string) => {
    setIsMobileMenuOpen(false);
    if (category) {
      setActiveCategory(category as any);
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#09090b]/90 border-b border-white/5 transition-all">
      {/* Slim Promotional Bar (≤ 40px) */}
      {showAnnouncement && (
        <div className="bg-gradient-to-r from-zinc-900 via-black to-zinc-900 text-zinc-300 text-[11px] sm:text-xs py-1.5 px-4 border-b border-white/5 flex items-center justify-between">
          <div className="w-full text-center tracking-widest font-medium uppercase truncate">
            <span className="text-white font-semibold">FREE EXPRESS DELIVERY</span> ON ORDERS OVER ₹1,499 ACROSS INDIA · CODE: <span className="text-white font-mono font-semibold">VIKFIRST15</span> FOR 15% OFF
          </div>
          <button
            onClick={() => setShowAnnouncement(false)}
            className="text-zinc-500 hover:text-white transition-colors ml-2 shrink-0 p-0.5"
            aria-label="Dismiss banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Navigation - Strict 3-zone contract */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-8">
        
        {/* Zone 1: Single text wordmark */}
        <div className="flex items-center gap-4 shrink-0">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex flex-col items-start leading-none"
          >
            <span className="text-xl sm:text-2xl font-black tracking-tight text-white group-hover:text-zinc-200 transition-colors uppercase whitespace-nowrap">
              VIK CLOTHING
            </span>
            <span className="text-[9px] font-semibold tracking-[0.28em] text-zinc-400 uppercase mt-0.5 whitespace-nowrap">
              VEDANTH &amp; RUTHVIK
            </span>
          </a>
        </div>

        {/* Zone 2: Clean single-line text nav links */}
        <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold uppercase tracking-wider text-zinc-400">
          <button
            onClick={() => handleNavClick('shop')}
            className="hover:text-white transition-colors whitespace-nowrap"
          >
            Shop All
          </button>
          <button
            onClick={() => handleNavClick('shop', 'Oversized Tees')}
            className="hover:text-white transition-colors whitespace-nowrap"
          >
            Oversized Tees
          </button>
          <button
            onClick={() => handleNavClick('shop', 'Heavyweight Hoodies')}
            className="hover:text-white transition-colors whitespace-nowrap"
          >
            Heavy Hoodies
          </button>
          <button
            onClick={() => handleNavClick('about')}
            className="hover:text-white transition-colors whitespace-nowrap"
          >
            Brand Story
          </button>
          <button
            onClick={() => setIsOrderTrackingOpen(true)}
            className="hover:text-white transition-colors whitespace-nowrap"
          >
            Track Order
          </button>
        </nav>

        {/* Zone 3: Actions Cluster */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Quick Search Toggle */}
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="p-2 text-zinc-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
            aria-label="Search clothing"
          >
            <Search className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Wishlist Button with count */}
          <button
            onClick={() => {
              handleNavClick('shop');
            }}
            className="p-2 text-zinc-400 hover:text-white transition-colors relative rounded-lg hover:bg-white/5"
            aria-label="Wishlist"
          >
            <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-zinc-800 text-zinc-200 text-[10px] font-bold rounded-full flex items-center justify-center border border-white/20">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Cart / Bag Button with count */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 bg-white text-black hover:bg-zinc-200 transition-colors rounded-md text-xs sm:text-sm font-semibold whitespace-nowrap"
            aria-label="Open Cart"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Bag</span>
            <span className="bg-black text-white px-1.5 py-0.5 rounded text-[11px] font-mono font-bold leading-none">
              {cartCount}
            </span>
          </button>

          {/* Admin Management Dashboard Trigger */}
          <button
            onClick={() => setIsAdminOpen(true)}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-400 hover:text-white border border-white/10 hover:border-white/30 rounded-md transition-colors"
            title="Manage and update products, stock, and orders"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Admin</span>
          </button>

          {/* PWA Install Button if available */}
          {isInstallable && !isInstalled && (
            <button
              onClick={install}
              className="hidden md:flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-md hover:bg-emerald-500/20 transition-colors"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>Install App</span>
            </button>
          )}

          {/* Mobile menu hamburger toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-white/5"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Live Search Bar */}
      {isSearchOpen && (
        <div className="bg-[#121217] border-b border-white/10 px-4 py-3 animate-in fade-in duration-150">
          <div className="max-w-3xl mx-auto flex items-center gap-3">
            <Search className="w-4 h-4 text-zinc-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                const shopSection = document.getElementById('shop');
                if (shopSection && e.target.value.length > 0) {
                  shopSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              placeholder="Search oversized tees, heavy hoodies, cargo pants, 260 GSM..."
              className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
              autoFocus
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs text-zinc-400 hover:text-white uppercase font-mono px-2 py-1"
              >
                Clear
              </button>
            )}
            <button
              onClick={() => setIsSearchOpen(false)}
              className="text-xs text-zinc-400 hover:text-white"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-b border-white/10 bg-[#0d0d10] px-6 py-6 flex flex-col gap-4 animate-in slide-in-from-top duration-200">
          <div className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-1">
            Collections
          </div>
          <button
            onClick={() => handleNavClick('shop')}
            className="text-left py-1.5 text-base font-semibold text-white hover:text-zinc-300"
          >
            Shop All Streetwear
          </button>
          <button
            onClick={() => handleNavClick('shop', 'Oversized Tees')}
            className="text-left py-1.5 text-base font-medium text-zinc-300 hover:text-white flex items-center justify-between"
          >
            <span>Oversized Tees (240–260 GSM)</span>
            <span className="text-xs font-mono text-zinc-400">Drop 01</span>
          </button>
          <button
            onClick={() => handleNavClick('shop', 'Heavyweight Hoodies')}
            className="text-left py-1.5 text-base font-medium text-zinc-300 hover:text-white flex items-center justify-between"
          >
            <span>Heavyweight Hoodies (400 GSM)</span>
            <span className="text-xs font-mono text-zinc-400">Origins</span>
          </button>
          <button
            onClick={() => handleNavClick('shop', 'Cargo & Bottoms')}
            className="text-left py-1.5 text-base font-medium text-zinc-300 hover:text-white"
          >
            Tactical Cargo Pants
          </button>

          <hr className="border-white/10 my-2" />

          <div className="flex flex-col gap-3">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsOrderTrackingOpen(true);
              }}
              className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white py-1"
            >
              <Compass className="w-4 h-4 text-zinc-400" />
              <span>Track Live Delhivery Status</span>
            </button>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsAdminOpen(true);
              }}
              className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white py-1"
            >
              <SlidersHorizontal className="w-4 h-4 text-zinc-400" />
              <span>Admin Management Portal (Add/Remove Products)</span>
            </button>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsDeploymentGuideOpen(true);
              }}
              className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white py-1"
            >
              <ShieldCheck className="w-4 h-4 text-zinc-400" />
              <span>Production Launch &amp; Setup Guide</span>
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className="text-left text-sm text-zinc-400 hover:text-white py-1"
            >
              Founders Story: Vedanth &amp; Ruthvik
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
