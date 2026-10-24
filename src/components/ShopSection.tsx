import React, { useMemo, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Product, ProductCategory } from '../types';
import { Heart, Eye, ShoppingBag, SlidersHorizontal, Sparkles, AlertCircle } from 'lucide-react';

const CATEGORIES: ProductCategory[] = [
  'All',
  'Oversized Tees',
  'Heavyweight Hoodies',
  'Sweatshirts',
  'Cargo & Bottoms',
  'Accessories',
];

const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

export const ShopSection: React.FC = () => {
  const {
    products,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    selectedSizeFilter,
    setSelectedSizeFilter,
    sortBy,
    setSortBy,
    setSelectedProduct,
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useStore();

  const [columnCount, setColumnCount] = useState<3 | 4>(3);

  // Filter & Sort Pipeline
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category filter
      if (activeCategory !== 'All' && product.category !== activeCategory) {
        return false;
      }
      // Size filter
      if (selectedSizeFilter && !product.sizes.includes(selectedSizeFilter as any)) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesTitle = product.title.toLowerCase().includes(query);
        const matchesCategory = product.category.toLowerCase().includes(query);
        const matchesDesc = product.description.toLowerCase().includes(query);
        const matchesFabric = product.fabricDetails.toLowerCase().includes(query);
        if (!matchesTitle && !matchesCategory && !matchesDesc && !matchesFabric) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sortBy === 'price-low') {
        return a.price - b.price;
      }
      if (sortBy === 'price-high') {
        return b.price - a.price;
      }
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      // Default: featured / bestsellers first
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [products, activeCategory, selectedSizeFilter, searchQuery, sortBy]);

  return (
    <section id="shop" className="py-14 sm:py-20 bg-[#09090b] min-h-[700px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/5">
          <div>
            <div className="text-xs font-semibold tracking-[0.25em] text-zinc-400 uppercase">
              ARCHIVE &amp; DROPS
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase text-white tracking-tight mt-1">
              Curated Streetwear Catalog
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'drop' : 'drops'} engineered in Bengaluru
            </p>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase font-medium text-zinc-400 tracking-wider">Sort by</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#141418] border border-white/10 text-white text-xs uppercase tracking-wider rounded-md px-3 py-2 font-medium focus:outline-none focus:border-white/30"
            >
              <option value="featured">Featured Drops</option>
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Filter Controls Bar (Interactive tabs / segmented buttons) */}
        <div className="py-6 flex flex-wrap items-center justify-between gap-4">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#121217] rounded-lg border border-white/5 overflow-x-auto max-w-full">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-md transition-all whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-white text-black shadow-sm font-bold'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Size Filter Pills */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-zinc-400 uppercase tracking-wider hidden sm:inline">Size:</span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setSelectedSizeFilter(null)}
                className={`px-2.5 py-1 text-xs font-mono rounded transition-colors ${
                  selectedSizeFilter === null
                    ? 'bg-zinc-700 text-white font-bold'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                ALL
              </button>
              {SIZES.map((size) => (
                <button
                  key={size}
                  onClick={() =>
                    setSelectedSizeFilter(selectedSizeFilter === size ? null : size)
                  }
                  className={`px-2.5 py-1 text-xs font-mono rounded transition-colors ${
                    selectedSizeFilter === size
                      ? 'bg-white text-black font-bold'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Active Search Notice if searching */}
        {searchQuery && (
          <div className="mb-6 flex items-center justify-between bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-xs text-zinc-300">
            <span>
              Searching for: <strong className="text-white font-mono font-bold">"{searchQuery}"</strong>
            </span>
            <button
              onClick={() => setSearchQuery('')}
              className="text-zinc-400 hover:text-white uppercase font-semibold"
            >
              Reset Search
            </button>
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center flex flex-col items-center justify-center">
            <AlertCircle className="w-10 h-10 text-zinc-500 mb-3" />
            <h3 className="text-lg font-bold text-white uppercase tracking-tight">No products found</h3>
            <p className="text-xs text-zinc-400 mt-1 max-w-sm">
              We couldn't find any streetwear pieces matching your current filters.
            </p>
            <button
              onClick={() => {
                setActiveCategory('All');
                setSelectedSizeFilter(null);
                setSearchQuery('');
              }}
              className="mt-5 px-4 py-2 bg-white text-black font-bold text-xs uppercase tracking-wider rounded-md hover:bg-zinc-200"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((product) => {
              const inWishlist = isInWishlist(product.id);
              const isLowStock = product.stock > 0 && product.stock <= 5;
              const isOutOfStock = product.stock === 0;

              return (
                <div
                  key={product.id}
                  className="group relative flex flex-col bg-[#111116] rounded-xl border border-white/5 overflow-hidden transition-all duration-300 hover:border-white/20 hover:-translate-y-1 shadow-lg"
                >
                  {/* Top Image Showcase (70% card focus on neutral solid backdrop) */}
                  <div
                    className="relative aspect-[4/5] bg-[#0c0c0f] overflow-hidden cursor-pointer"
                    onClick={() => setSelectedProduct(product)}
                  >
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />

                    {/* Subtle Scrim at Bottom */}
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#111116] via-transparent to-transparent opacity-60" />

                    {/* Subtle Text Tag (Section 2.B: Max 1 subtle text tag) */}
                    {product.badge && (
                      <div className="absolute top-3 left-3 bg-[#09090b]/80 backdrop-blur-md border border-white/10 px-2 py-1 text-[10px] font-mono font-semibold tracking-wider text-zinc-300 uppercase rounded">
                        {product.badge}
                      </div>
                    )}

                    {/* Wishlist Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(product.id);
                      }}
                      className="absolute top-3 right-3 p-2 rounded-full bg-[#09090b]/80 backdrop-blur-md border border-white/10 text-zinc-300 hover:text-white transition-colors"
                      aria-label={inWishlist ? 'Remove from wishlist' : 'Save to wishlist'}
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          inWishlist ? 'fill-red-500 text-red-500' : ''
                        }`}
                      />
                    </button>

                    {/* Quick View Button on Hover */}
                    <div className="absolute inset-x-4 bottom-4 hidden sm:flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProduct(product);
                        }}
                        className="w-full py-2.5 bg-white/95 backdrop-blur-md text-black font-bold text-xs uppercase tracking-wider rounded shadow-xl hover:bg-white flex items-center justify-center gap-1.5 active:scale-98"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Quick View &amp; Sizing</span>
                      </button>
                    </div>
                  </div>

                  {/* Product Card Details */}
                  <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
                    <div>
                      {/* Quiet Category & Stock Indicator */}
                      <div className="flex items-center justify-between text-xs text-zinc-400 mb-1.5">
                        <span className="font-semibold uppercase tracking-wider text-[11px]">
                          {product.category}
                        </span>
                        {isOutOfStock ? (
                          <span className="text-rose-400 font-mono text-[10px] uppercase">Sold Out</span>
                        ) : isLowStock ? (
                          <span className="text-amber-400 font-mono text-[10px] uppercase">
                            Only {product.stock} left
                          </span>
                        ) : (
                          <span className="text-zinc-400 font-mono text-[10px]">In Stock</span>
                        )}
                      </div>

                      {/* Product Name */}
                      <h3
                        onClick={() => setSelectedProduct(product)}
                        className="text-sm sm:text-base font-bold text-white uppercase tracking-tight line-clamp-1 hover:text-zinc-300 transition-colors cursor-pointer"
                      >
                        {product.title}
                      </h3>

                      {/* Fabric / Fit Kicker */}
                      <p className="text-xs text-zinc-400 line-clamp-1 mt-1 font-normal">
                        {product.fit}
                      </p>
                    </div>

                    {/* Price & Action Row */}
                    <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="text-base sm:text-lg font-bold font-mono text-white tabular-nums">
                          ₹{product.price.toLocaleString('en-IN')}
                        </span>
                        {product.originalPrice > product.price && (
                          <span className="text-xs font-mono text-zinc-400 line-through tabular-nums">
                            ₹{product.originalPrice.toLocaleString('en-IN')}
                          </span>
                        )}
                        {product.discountPercent > 0 && (
                          <span className="text-[11px] font-mono text-emerald-400 font-semibold">
                            {product.discountPercent}% OFF
                          </span>
                        )}
                      </div>

                      {/* Direct Add to Bag */}
                      <button
                        onClick={() => {
                          const defaultSize = product.sizes[0] || 'L';
                          const defaultColor = product.colors[0]?.name || 'Onyx Black';
                          addToCart(product, defaultSize, defaultColor, 1);
                        }}
                        disabled={isOutOfStock}
                        className={`p-2 rounded-md transition-colors ${
                          isOutOfStock
                            ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed'
                            : 'bg-[#1e1e24] text-zinc-200 hover:bg-white hover:text-black border border-white/10'
                        }`}
                        title="Add to Bag (Size L)"
                        aria-label="Add to Bag"
                      >
                        <ShoppingBag className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
