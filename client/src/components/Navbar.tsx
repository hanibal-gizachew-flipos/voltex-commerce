import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, User, X, Zap } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/products';

export function Navbar() {
  const { cartCount, wishlist, setCartOpen, searchQuery, setSearchQuery, products, user } =
    useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const navigate = useNavigate();

  const quickResults =
    searchQuery.trim().length > 1
      ? products
          .filter(
            (p) =>
              p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              p.category.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .slice(0, 4)
      : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    navigate('/shop');
  };

  return (
    <header className="sticky top-0 z-40 bg-[#09090B]/90 backdrop-blur-xl border-b border-zinc-800/80">
      <div className="bg-[#FFD400] text-black text-[11px] sm:text-xs font-mono font-bold tracking-wider uppercase py-1.5 px-4 text-center">
        VOLTEX DROP 04 LIVE — FREE EXPRESS GLOBAL SHIPPING ON ORDERS OVER $150
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-9 h-9 bg-[#FFD400] flex items-center justify-center rounded-sm group-hover:rotate-6 transition-transform">
            <Zap className="w-5 h-5 text-black fill-black" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-white">
            VOLT<span className="text-[#FFD400]">EX</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
          {[
            { to: '/', label: 'Home' },
            { to: '/shop', label: 'Shop' },
            { to: '/about', label: 'About' },
            { to: '/contact', label: 'Contact' },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative py-1 transition-colors ${
                  isActive ? 'text-[#FFD400]' : 'text-zinc-300 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block relative flex-1 max-w-sm">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search gear, audio, gaming..."
              className="w-full bg-zinc-900 border border-zinc-800 focus:border-[#FFD400] text-sm text-white pl-10 pr-4 py-2 rounded-sm outline-none transition-colors"
            />
          </form>

          {searchFocused && quickResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-zinc-950 border border-zinc-800 shadow-2xl rounded-sm overflow-hidden z-50">
              {quickResults.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onMouseDown={() => {
                    navigate(`/product/${p.id}`);
                    setSearchFocused(false);
                  }}
                  className="w-full px-4 py-2.5 text-left hover:bg-zinc-900 flex items-center justify-between border-b border-zinc-900 last:border-0"
                >
                  <div>
                    <p className="text-sm font-medium text-white">{p.name}</p>
                    <p className="text-xs text-zinc-400">{p.category}</p>
                  </div>
                  <span className="text-sm font-mono font-bold text-[#FFD400]">${p.price}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/account"
            className="p-2 text-zinc-300 hover:text-[#FFD400] transition-colors relative"
            aria-label="Account"
          >
            <User className="w-5 h-5" />
            {user && (
              <span className="w-2 h-2 rounded-full bg-[#FFD400] absolute top-1.5 right-1.5" />
            )}
          </Link>

          <Link
            to="/account"
            className="p-2 text-zinc-300 hover:text-[#FFD400] transition-colors relative"
            aria-label="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-zinc-800 text-[#FFD400] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            onClick={() => setCartOpen(true)}
            className="flex items-center gap-2 bg-[#FFD400] hover:bg-[#F2C200] text-black font-semibold text-sm px-3.5 py-2 rounded-sm transition-transform active:scale-95 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="font-mono">{cartCount}</span>
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-zinc-300 hover:text-white"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div className="hidden lg:block border-t border-zinc-900 bg-[#0D0D10]">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center gap-6 text-xs text-zinc-400">
          <span className="font-mono uppercase text-[#FFD400] tracking-wider">Catalog //</span>
          {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
            <Link
              key={cat}
              to={`/shop?category=${encodeURIComponent(cat)}`}
              className="hover:text-white transition-colors"
            >
              {cat}
            </Link>
          ))}
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-zinc-950 border-t border-zinc-800 px-4 py-4 space-y-4">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search VOLTEX catalog..."
              className="w-full bg-zinc-900 border border-zinc-800 text-sm text-white pl-9 pr-4 py-2 rounded-sm outline-none"
            />
          </form>
          <div className="flex flex-col gap-2">
            {[
              { to: '/', label: 'Home' },
              { to: '/shop', label: 'Shop All Products' },
              { to: '/about', label: 'About Brand' },
              { to: '/contact', label: 'Contact & FAQ' },
              { to: '/account', label: 'Account & Wishlist' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="py-2 px-2 text-zinc-200 hover:text-[#FFD400] border-b border-zinc-900"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}