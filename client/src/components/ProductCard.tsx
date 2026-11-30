import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import type { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { ProductVisual } from './ProductVisual';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, wishlist, setQuickViewProduct } = useStore();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const isSaved = wishlist.includes(product.id);

  const discount =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 10 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.2s ease-out',
      }}
      className="group bg-white text-black border border-zinc-200 hover:border-[#FFD400] flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-[0_24px_45px_-12px_rgba(0,0,0,0.35)] relative"
    >
      {/* Top Visual Stage */}
      <div className="relative bg-[#0B0B0F] aspect-[4/3] overflow-hidden p-5 flex items-center justify-center">
        {/* Corner HUD Brackets */}
        <span className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#FFD400]/40 group-hover:border-[#FFD400] transition-colors pointer-events-none" />
        <span className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#FFD400]/40 group-hover:border-[#FFD400] transition-colors pointer-events-none" />

        {product.badge && (
          <span className="absolute top-3 left-3 z-10 bg-[#FFD400] text-black text-[10px] font-mono font-bold px-2.5 py-1 tracking-wider">
            {product.badge}
          </span>
        )}
        {discount && (
          <span className="absolute bottom-3 left-3 z-10 bg-black/85 border border-zinc-700 text-[#FFD400] text-[10px] font-mono font-bold px-2 py-0.5">
            -{discount}%
          </span>
        )}

        <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
          <button
            onClick={() => toggleWishlist(product.id)}
            aria-label="Toggle wishlist"
            className={`w-8 h-8 flex items-center justify-center border transition-colors cursor-pointer ${
              isSaved
                ? 'bg-[#FFD400] border-[#FFD400] text-black'
                : 'bg-zinc-900/80 border-zinc-700 text-white hover:border-[#FFD400]'
            }`}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-black' : ''}`} />
          </button>
          <button
            onClick={() => setQuickViewProduct(product)}
            aria-label="Quick view"
            className="w-8 h-8 flex items-center justify-center bg-zinc-900/80 border border-zinc-700 text-white hover:bg-[#FFD400] hover:text-black hover:border-[#FFD400] transition-colors cursor-pointer"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        <Link to={`/product/${product.id}`} className="w-full h-full flex items-center justify-center">
          <ProductVisual
            type={product.visualType}
            className="w-full h-full max-h-48 group-hover:scale-110 transition-transform duration-500"
          />
        </Link>
      </div>

      {/* Product Info */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-4 bg-white">
        <div>
          <div className="flex items-center justify-between text-xs text-zinc-500 mb-1.5">
            <span className="font-mono uppercase tracking-wider">{product.category}</span>
            <span className="flex items-center gap-1 font-semibold text-black">
              <Star className="w-3.5 h-3.5 fill-[#FFD400] text-[#FFD400]" />
              {product.rating}
              <span className="text-zinc-400 font-normal">({product.reviewCount})</span>
            </span>
          </div>

          <Link to={`/product/${product.id}`}>
            <h3 className="font-tech font-bold text-lg leading-snug text-zinc-950 group-hover:text-black">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-zinc-600 mt-1.5 line-clamp-2">{product.shortDesc}</p>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-zinc-200">
          <div className="flex items-baseline gap-2">
            <span className="font-display font-bold text-xl text-black">${product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-zinc-400 line-through">${product.originalPrice}</span>
            )}
          </div>

          <button
            onClick={() => addToCart(product)}
            className="flex items-center gap-1.5 bg-black hover:bg-[#FFD400] text-white hover:text-black text-xs font-bold uppercase tracking-wider px-3.5 py-2.5 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}