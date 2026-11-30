import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export function ShopPage() {
  const { products, searchQuery, setSearchQuery } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [maxPrice, setMaxPrice] = useState(700);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(8);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat) setSelectedCategory(paramCat);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
      const priceMatch = p.price <= maxPrice;
      const ratingMatch = p.rating >= minRating;
      const searchMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catMatch && priceMatch && ratingMatch && searchMatch;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    if (sortBy === 'popular') return [...list].sort((a, b) => b.reviewCount - a.reviewCount);
    return list;
  }, [products, selectedCategory, maxPrice, minRating, sortBy, searchQuery]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setVisibleCount(8);
    if (cat === 'All') setSearchParams({});
    else setSearchParams({ category: cat });
  };

  return (
    <div className="bg-zinc-100 text-black min-h-screen">
      <div className="bg-[#09090B] text-white py-12 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-[#FFD400] uppercase tracking-widest">
              VOLTEX FULL CATALOG
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl mt-1">
              {selectedCategory === 'All' ? 'All Hardware & Gear' : selectedCategory}
            </h1>
          </div>
          <p className="text-sm text-zinc-400 font-mono">
            Showing {Math.min(visibleCount, filtered.length)} of {filtered.length} products
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-3 space-y-6 bg-white p-6 border border-zinc-200 h-fit">
          <div className="flex items-center gap-2 font-display font-bold text-lg pb-3 border-b border-zinc-200">
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </div>

          <div>
            <label className="block font-mono text-xs uppercase text-zinc-500 mb-2">
              Search Keyword
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by name..."
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block font-mono text-xs uppercase text-zinc-500 mb-2">
              Categories
            </label>
            <div className="flex flex-wrap lg:flex-col gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`text-left text-sm px-3 py-2 transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-black text-[#FFD400] font-bold'
                      : 'hover:bg-zinc-100 text-zinc-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono mb-2">
              <span className="uppercase text-zinc-500">Max Price</span>
              <span className="font-bold text-black">${maxPrice}</span>
            </div>
            <input
              type="range"
              min={50}
              max={700}
              step={10}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-black cursor-pointer"
            />
          </div>

          <div>
            <label className="block font-mono text-xs uppercase text-zinc-500 mb-2">
              Minimum Rating
            </label>
            <select
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="w-full border border-zinc-300 px-3 py-2 text-sm bg-white"
            >
              <option value={0}>All Ratings</option>
              <option value={4.7}>4.7★ & Up</option>
              <option value={4.8}>4.8★ & Up</option>
              <option value={4.9}>4.9★ Only</option>
            </select>
          </div>
        </aside>

        <div className="lg:col-span-9 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 border border-zinc-200">
            <span className="text-sm text-zinc-600">
              {filtered.length} matching hardware items
            </span>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase text-zinc-500">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-zinc-300 px-3 py-1.5 text-sm bg-white"
              >
                <option value="featured">Featured</option>
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white border border-zinc-200 p-16 text-center space-y-4">
              <p className="font-display font-bold text-xl">No products match those filters.</p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setMaxPrice(700);
                  setMinRating(0);
                  setSearchQuery('');
                }}
                className="bg-black text-[#FFD400] px-6 py-3 text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.slice(0, visibleCount).map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>

              {visibleCount < filtered.length && (
                <div className="text-center pt-4">
                  <button
                    onClick={() => setVisibleCount((c) => c + 6)}
                    className="bg-black hover:bg-[#FFD400] text-white hover:text-black font-bold text-xs uppercase tracking-wider px-8 py-4 transition-colors cursor-pointer"
                  >
                    Load More Products
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}