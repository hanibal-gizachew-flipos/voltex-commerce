import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Heart, Minus, Plus, Shield, ShoppingBag, Star, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductVisual } from '../components/ProductVisual';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailsPage() {
  const { id } = useParams();
  const { products, addToCart, toggleWishlist, wishlist } = useStore();
  const [qty, setQty] = useState(1);
  const [angle, setAngle] = useState(0);

  const product = products.find((p) => p.id === id) || products[0];
  const isSaved = wishlist.includes(product.id);
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const fallbackRelated =
    related.length > 0
      ? related
      : products.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="bg-white text-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase text-zinc-500 hover:text-black mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Shop
        </Link>

        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-[#0B0B0F] aspect-square flex items-center justify-center p-10 border border-zinc-800 relative overflow-hidden">
              <div
                style={{
                  transform: `perspective(900px) rotateY(${angle}deg)`,
                  transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="w-full max-w-sm"
              >
                <ProductVisual type={product.visualType} />
              </div>
              <span className="absolute bottom-4 right-4 font-mono text-[10px] text-zinc-500">
                ANGLE VIEW: {angle}°
              </span>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {[0, -18, 18, 35].map((deg, idx) => (
                <button
                  key={idx}
                  onClick={() => setAngle(deg)}
                  className={`bg-[#0B0B0F] p-3 border transition-colors cursor-pointer ${
                    angle === deg ? 'border-[#FFD400] ring-2 ring-[#FFD400]' : 'border-zinc-800'
                  }`}
                >
                  <div style={{ transform: `rotateY(${deg}deg)` }}>
                    <ProductVisual type={product.visualType} className="h-14 w-full" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="bg-[#FFD400] text-black font-mono text-xs font-bold px-2.5 py-1 uppercase">
                {product.category}
              </span>
              <h1 className="font-display font-bold text-3xl sm:text-4xl mt-3">{product.name}</h1>

              <div className="flex items-center gap-3 mt-3">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#FFD400] text-[#FFD400]" />
                  ))}
                </div>
                <span className="text-sm font-bold">{product.rating}</span>
                <span className="text-sm text-zinc-500">({product.reviewCount} verified reviews)</span>
              </div>
            </div>

            <div className="flex items-baseline gap-3 py-4 border-y border-zinc-200">
              <span className="font-display font-bold text-4xl">${product.price}</span>
              {product.originalPrice && (
                <span className="text-lg text-zinc-400 line-through">${product.originalPrice}</span>
              )}
            </div>

            <p className="text-zinc-700 leading-relaxed">{product.description}</p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="flex items-center border border-black">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="p-3.5 hover:bg-zinc-100 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-5 font-mono font-bold">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="p-3.5 hover:bg-zinc-100 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={() => addToCart(product, qty)}
                className="flex-1 bg-black hover:bg-[#FFD400] text-white hover:text-black font-bold text-sm uppercase tracking-wider py-4 px-6 flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" /> Add to Bag — ${(product.price * qty).toFixed(2)}
              </button>

              <button
                onClick={() => toggleWishlist(product.id)}
                className={`p-4 border cursor-pointer ${
                  isSaved ? 'bg-[#FFD400] border-black' : 'border-zinc-300 hover:border-black'
                }`}
                aria-label="Wishlist"
              >
                <Heart className={`w-5 h-5 ${isSaved ? 'fill-black' : ''}`} />
              </button>
            </div>

            <div className="pt-4">
              <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-3">
                Technical Specifications
              </h3>
              <div className="border border-zinc-200 divide-y divide-zinc-200">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="grid grid-cols-2 px-4 py-3 text-sm">
                    <span className="font-semibold text-zinc-600">{spec.label}</span>
                    <span className="font-mono text-black">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 text-xs text-zinc-600 pt-2">
              <div className="flex items-center gap-2 bg-zinc-100 p-3">
                <Truck className="w-4 h-4 text-black" /> Free express shipping over $150
              </div>
              <div className="flex items-center gap-2 bg-zinc-100 p-3">
                <Shield className="w-4 h-4 text-black" /> 2-Year VOLTEX Hardware Warranty
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-12 border-t border-zinc-200">
          <h2 className="font-display font-bold text-2xl sm:text-3xl mb-8">
            Recommended Hardware
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {fallbackRelated.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}