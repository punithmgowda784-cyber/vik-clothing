import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, Heart, ShoppingBag, Zap, ChevronDown, ChevronUp, Ruler, Truck, ShieldCheck, Check } from 'lucide-react';

export const ProductDetailModal: React.FC = () => {
  const {
    selectedProduct,
    setSelectedProduct,
    addToCart,
    setIsCheckoutOpen,
    setIsCartOpen,
    toggleWishlist,
    isInWishlist,
    setIsSizeChartOpen,
  } = useStore();

  if (!selectedProduct) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>(selectedProduct.sizes[0] || 'L');
  const [selectedColor, setSelectedColor] = useState<string>(selectedProduct.colors[0]?.name || 'Standard');
  const [quantity, setQuantity] = useState(1);
  const [activeAccordion, setActiveAccordion] = useState<'fabric' | 'fit' | 'shipping' | null>('fabric');

  const inWishlist = isInWishlist(selectedProduct.id);
  const isOutOfStock = selectedProduct.stock === 0;

  const handleAddToCart = () => {
    addToCart(selectedProduct, selectedSize, selectedColor, quantity);
  };

  const handleBuyNow = () => {
    addToCart(selectedProduct, selectedSize, selectedColor, quantity);
    setSelectedProduct(null);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-4xl bg-[#121217] border border-white/10 rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Floating Close Button */}
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#09090b]/80 border border-white/10 text-zinc-400 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Body: 2-Column Split */}
        <div className="overflow-y-auto p-5 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Left Column: Gallery & Thumbnails (6 cols) */}
          <div className="md:col-span-6 flex flex-col gap-4">
            {/* Primary Main Image with Zoom container */}
            <div className="relative aspect-[4/5] bg-[#0c0c0f] rounded-xl overflow-hidden border border-white/5 flex items-center justify-center">
              <img
                src={selectedProduct.images[activeImageIndex] || selectedProduct.images[0]}
                alt={selectedProduct.title}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {selectedProduct.badge && (
                <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md border border-white/10 px-2.5 py-1 text-[11px] font-mono font-bold tracking-wider text-zinc-200 uppercase rounded">
                  {selectedProduct.badge}
                </div>
              )}
            </div>

            {/* Thumbnails Row if multiple */}
            {selectedProduct.images.length > 1 && (
              <div className="flex items-center gap-3">
                {selectedProduct.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-16 h-20 rounded-lg overflow-hidden border-2 transition-all bg-[#09090b] ${
                      activeImageIndex === idx
                        ? 'border-white scale-105 shadow-md'
                        : 'border-white/10 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Contiguous Purchase Module (6 cols) */}
          <div className="md:col-span-6 flex flex-col justify-between">
            <div>
              {/* Category & Rating */}
              <div className="flex items-center justify-between text-xs text-zinc-400 mb-1.5">
                <span className="font-semibold uppercase tracking-wider text-[11px]">
                  {selectedProduct.category}
                </span>
                <span className="font-mono text-zinc-300">
                  ★ {selectedProduct.rating.toFixed(1)} ({selectedProduct.reviewsCount} reviews)
                </span>
              </div>

              {/* Title */}
              <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
                {selectedProduct.title}
              </h1>

              {/* Price Row */}
              <div className="mt-3 flex items-baseline gap-3">
                <span className="text-2xl font-bold font-mono text-white tabular-nums">
                  ₹{selectedProduct.price.toLocaleString('en-IN')}
                </span>
                {selectedProduct.originalPrice > selectedProduct.price && (
                  <span className="text-sm font-mono text-zinc-400 line-through tabular-nums">
                    ₹{selectedProduct.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
                {selectedProduct.discountPercent > 0 && (
                  <span className="text-xs font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    SAVE {selectedProduct.discountPercent}%
                  </span>
                )}
              </div>
              <p className="text-[11px] text-zinc-400 mt-1">Inclusive of all taxes · Free delivery above ₹1,499</p>

              <hr className="border-white/5 my-4" />

              {/* Description */}
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                {selectedProduct.description}
              </p>

              {/* Color Swatches */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs uppercase font-semibold text-zinc-300 mb-2">
                  <span>Color: <strong className="text-white">{selectedColor}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  {selectedProduct.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded border text-xs font-medium transition-all ${
                        selectedColor === c.name
                          ? 'border-white bg-white/10 text-white font-semibold'
                          : 'border-white/10 bg-[#16161b] text-zinc-400 hover:text-white'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-white/20 shrink-0"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector with Size Chart trigger */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs uppercase font-semibold text-zinc-300 mb-2">
                  <span>Size: <strong className="text-white font-mono">{selectedSize}</strong></span>
                  <button
                    onClick={() => setIsSizeChartOpen(true)}
                    className="text-zinc-400 hover:text-white flex items-center gap-1 transition-colors text-[11px] underline underline-offset-2"
                  >
                    <Ruler className="w-3 h-3" />
                    <span>Size Guide</span>
                  </button>
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {selectedProduct.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`py-2 text-xs font-mono font-bold rounded border transition-all ${
                        selectedSize === s
                          ? 'bg-white text-black border-white shadow'
                          : 'bg-[#18181f] text-zinc-300 border-white/10 hover:border-white/30'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stock Status Note */}
              <div className="mt-3 text-xs font-mono">
                {isOutOfStock ? (
                  <span className="text-rose-400">● Currently out of stock in Bengaluru studio</span>
                ) : selectedProduct.stock <= 5 ? (
                  <span className="text-amber-400">● Low stock: Only {selectedProduct.stock} left in this run</span>
                ) : (
                  <span className="text-emerald-400">● In stock · Dispatches within 24 hours</span>
                )}
              </div>

              {/* Quantity Picker & Action Buttons */}
              <div className="mt-6 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  {/* Quantity Stepper */}
                  <div className="flex items-center border border-white/10 rounded-md bg-[#16161c] px-3 py-2 text-xs font-mono">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="text-zinc-400 hover:text-white px-2 py-0.5"
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="px-3 font-bold text-white tabular-nums">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(selectedProduct.stock, quantity + 1))}
                      className="text-zinc-400 hover:text-white px-2 py-0.5"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  {/* Add to Bag Button */}
                  <button
                    onClick={handleAddToCart}
                    disabled={isOutOfStock}
                    className={`flex-1 py-3 px-4 rounded-md font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-98 ${
                      isOutOfStock
                        ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed'
                        : 'bg-white text-black hover:bg-zinc-200'
                    }`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag</span>
                  </button>

                  {/* Wishlist Toggle Button */}
                  <button
                    onClick={() => toggleWishlist(selectedProduct.id)}
                    className="p-3 rounded-md bg-[#16161c] border border-white/10 text-zinc-300 hover:text-white hover:border-white/30 transition-colors"
                    aria-label="Wishlist toggle"
                  >
                    <Heart className={`w-4 h-4 ${inWishlist ? 'fill-red-500 text-red-500' : ''}`} />
                  </button>
                </div>

                {/* Instant Buy Now Button */}
                <button
                  onClick={handleBuyNow}
                  disabled={isOutOfStock}
                  className={`w-full py-3 px-4 rounded-md font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all border ${
                    isOutOfStock
                      ? 'border-zinc-800 text-zinc-600 cursor-not-allowed'
                      : 'border-white/20 bg-gradient-to-r from-zinc-800 to-zinc-900 text-white hover:border-white/40'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>Buy Now (Instant Checkout)</span>
                </button>
              </div>

              {/* Accordion Specs */}
              <div className="mt-6 border-t border-white/5 divide-y divide-white/5 text-xs">
                {/* Fabric Spec */}
                <div className="py-2.5">
                  <button
                    onClick={() => setActiveAccordion(activeAccordion === 'fabric' ? null : 'fabric')}
                    className="w-full flex items-center justify-between text-zinc-200 font-semibold uppercase tracking-wider text-left"
                  >
                    <span>Fabric &amp; GSM Architecture</span>
                    {activeAccordion === 'fabric' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {activeAccordion === 'fabric' && (
                    <p className="mt-2 text-zinc-400 leading-relaxed font-normal">
                      {selectedProduct.fabricDetails}
                    </p>
                  )}
                </div>

                {/* Fit Spec */}
                <div className="py-2.5">
                  <button
                    onClick={() => setActiveAccordion(activeAccordion === 'fit' ? null : 'fit')}
                    className="w-full flex items-center justify-between text-zinc-200 font-semibold uppercase tracking-wider text-left"
                  >
                    <span>Fit &amp; Sizing Recommendation</span>
                    {activeAccordion === 'fit' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {activeAccordion === 'fit' && (
                    <p className="mt-2 text-zinc-400 leading-relaxed font-normal">
                      {selectedProduct.fit}
                    </p>
                  )}
                </div>

                {/* Delivery Spec */}
                <div className="py-2.5">
                  <button
                    onClick={() => setActiveAccordion(activeAccordion === 'shipping' ? null : 'shipping')}
                    className="w-full flex items-center justify-between text-zinc-200 font-semibold uppercase tracking-wider text-left"
                  >
                    <span>Shipping &amp; 7-Day Doorstep Returns</span>
                    {activeAccordion === 'shipping' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {activeAccordion === 'shipping' && (
                    <p className="mt-2 text-zinc-400 leading-relaxed font-normal">
                      Dispatched from Bengaluru fulfillment studio via Delhivery Air Express. Delivered within 3–5 business days across India. Free doorstep size exchange &amp; reverse pickup available within 7 days of delivery.
                    </p>
                  )}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
