import { useState } from 'react';
import { LogOut, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export function AccountPage() {
  const { user, loginDemoUser, logoutDemoUser, products, wishlist, orders } = useStore();
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    loginDemoUser(name.trim() || email.split('@')[0], email.trim());
  };

  return (
    <div className="bg-zinc-100 text-black min-h-screen py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="bg-white border border-zinc-200 p-8 max-w-xl">
          {user ? (
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#FFD400] flex items-center justify-center">
                  <User className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h1 className="font-display font-bold text-2xl">{user.name}</h1>
                  <p className="text-sm text-zinc-500">{user.email}</p>
                </div>
              </div>
              <button
                onClick={logoutDemoUser}
                className="flex items-center gap-1.5 border border-black px-4 py-2 text-xs font-bold uppercase hover:bg-black hover:text-white cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </button>
            </div>
          ) : (
            <form onSubmit={handleAuth} className="space-y-4">
              <div className="flex items-center justify-between">
                <h1 className="font-display font-bold text-2xl">
                  {isRegister ? 'Create Demo Account' : 'Sign In to VOLTEX'}
                </h1>
                <button
                  type="button"
                  onClick={() => setIsRegister(!isRegister)}
                  className="text-xs font-mono underline cursor-pointer"
                >
                  {isRegister ? 'Already have an account?' : 'Need an account? Register'}
                </button>
              </div>
              <p className="text-xs text-zinc-500">
                Local demonstration profile — saved directly in your browser.
              </p>
              {isRegister && (
                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-zinc-300 px-3 py-2.5 text-sm"
                />
              )}
              <input
                type="email"
                required
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-zinc-300 px-3 py-2.5 text-sm"
              />
              <input
                type="password"
                required
                placeholder="Password"
                className="w-full border border-zinc-300 px-3 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="bg-black text-[#FFD400] font-bold text-xs uppercase tracking-wider px-6 py-3.5 cursor-pointer"
              >
                {isRegister ? 'Register Demo Account' : 'Sign In'}
              </button>
            </form>
          )}
        </div>

        <div>
          <h2 className="font-display font-bold text-2xl mb-6">
            Saved Wishlist ({savedProducts.length})
          </h2>
          {savedProducts.length === 0 ? (
            <p className="text-sm text-zinc-500">No items saved in your wishlist yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {savedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="font-display font-bold text-2xl mb-4">
            Demo Order History ({orders.length})
          </h2>
          {orders.length === 0 ? (
            <p className="text-sm text-zinc-500">No demo orders placed yet.</p>
          ) : (
            <div className="space-y-3">
              {orders.map((ord) => (
                <div
                  key={ord.orderNumber}
                  className="bg-white border border-zinc-200 p-5 flex flex-wrap justify-between gap-4"
                >
                  <div>
                    <p className="font-mono font-bold text-sm">{ord.orderNumber}</p>
                    <p className="text-xs text-zinc-500">{ord.date} — {ord.status}</p>
                  </div>
                  <p className="font-display font-bold text-lg">${ord.total.toFixed(2)}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}