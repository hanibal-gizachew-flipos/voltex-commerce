import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Minus, Plus, ShoppingBag, Star, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductVisual } from './ProductVisual';

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none">
      <div
        className="h-full bg-[#FFD400] transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export function ToastBanner() {
  const { toast } = useStore();
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-6 right-6 z-50 bg-[#FFD400] text-black font-semibold text-sm px-4 py-3 shadow-2xl flex items-center gap-2 border border-black"
        >
          <Check className="w-4 h-4" />
          <span>{toast}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateQty, removeFromCart, cartTotal } = useStore();

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#0C0C0F] border-l border-zinc-800 z-50 flex flex-col"
          >
            <div className="p-5 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#FFD400]" />
                <h2 className="font-display font-bold text-lg text-white">YOUR GEAR BAG</h2>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="p-1.5 text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-20 text-zinc-400 space-y-4">
                  <p className="text-sm">Your bag is currently empty.</p>
                  <Link
                    to="/shop"
                    onClick={() => setCartOpen(false)}
                    className="inline-block bg-[#FFD400] text-black font-bold text-xs uppercase tracking-wider px-5 py-3"
                  >
                    Explore Catalog
                  </Link>
                </div>
              ) : (
                cart.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex gap-4 bg-zinc-900/60 border border-zinc-800 p-3"
                  >
                    <div className="w-20 h-20 bg-black shrink-0 p-2">
                      <ProductVisual type={product.visualType} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-display font-bold text-sm text-white truncate">
                        {product.name}
                      </h4>
                      <p className="text-xs font-mono text-[#FFD400] mt-0.5">
                        ${product.price}
                      </p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-zinc-700">
                          <button
                            onClick={() => updateQty(product.id, quantity - 1)}
                            className="p-1.5 text-zinc-300 hover:text-white cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs font-mono text-white">{quantity}</span>
                          <button
                            onClick={() => updateQty(product.id, quantity + 1)}
                            className="p-1.5 text-zinc-300 hover:text-white cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="text-zinc-500 hover:text-red-400 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-5 border-t border-zinc-800 bg-zinc-950 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">Subtotal</span>
                  <span className="font-display font-bold text-xl text-[#FFD400]">
                    ${cartTotal.toFixed(2)}
                  </span>
                </div>
                <Link
                  to="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="block w-full text-center bg-[#FFD400] hover:bg-[#F2C200] text-black font-bold text-sm uppercase tracking-wider py-3.5 transition-colors"
                >
                  Proceed to Checkout
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart } = useStore();

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white text-black max-w-2xl w-full grid md:grid-cols-2 overflow-hidden border-2 border-[#FFD400] relative"
          >
            <button
              onClick={() => setQuickViewProduct(null)}
              className="absolute top-3 right-3 z-10 w-8 h-8 bg-black text-white flex items-center justify-center hover:bg-[#FFD400] hover:text-black cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="bg-[#0B0B0E] p-8 flex items-center justify-center">
              <ProductVisual type={quickViewProduct.visualType} className="w-full max-h-60" />
            </div>

            <div className="p-6 flex flex-col justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase text-zinc-500">
                  {quickViewProduct.category}
                </span>
                <h3 className="font-display font-bold text-2xl mt-1">{quickViewProduct.name}</h3>
                <div className="flex items-center gap-2 mt-2">
                  <Star className="w-4 h-4 fill-[#FFD400] text-[#FFD400]" />
                  <span className="text-sm font-bold">{quickViewProduct.rating}</span>
                  <span className="text-xs text-zinc-500">
                    ({quickViewProduct.reviewCount} reviews)
                  </span>
                </div>
                <p className="text-sm text-zinc-600 mt-3">{quickViewProduct.description}</p>
              </div>

              <div className="space-y-3 pt-4 border-t border-zinc-200">
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-bold text-2xl">
                    ${quickViewProduct.price}
                  </span>
                  {quickViewProduct.originalPrice && (
                    <span className="text-sm text-zinc-400 line-through">
                      ${quickViewProduct.originalPrice}
                    </span>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      addToCart(quickViewProduct);
                      setQuickViewProduct(null);
                    }}
                    className="flex-1 bg-black hover:bg-[#FFD400] text-white hover:text-black font-bold text-xs uppercase tracking-wider py-3 transition-colors cursor-pointer"
                  >
                    Add to Bag
                  </button>
                  <Link
                    to={`/product/${quickViewProduct.id}`}
                    onClick={() => setQuickViewProduct(null)}
                    className="px-4 py-3 border border-black text-xs font-bold uppercase tracking-wider hover:bg-zinc-100"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}