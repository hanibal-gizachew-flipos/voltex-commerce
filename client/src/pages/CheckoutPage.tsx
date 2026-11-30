import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Lock } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { OrderRecord } from '../types';

export function CheckoutPage() {
  const { cart, cartTotal, placeDemoOrder } = useStore();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    country: 'United States',
  });
  const [confirmed, setConfirmed] = useState<OrderRecord | null>(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.email.includes('@') || !form.address || !form.city) {
      setError('Please complete all required shipping fields.');
      return;
    }
    setError('');
    const record = await placeDemoOrder(form);
    setConfirmed(record);
  };

  if (confirmed) {
    return (
      <div className="bg-zinc-100 text-black min-h-[75vh] py-20 px-4">
        <div className="max-w-xl mx-auto bg-white border-2 border-black p-8 text-center space-y-5">
          <div className="w-14 h-14 bg-[#FFD400] mx-auto flex items-center justify-center">
            <Check className="w-8 h-8 text-black" />
          </div>
          <h1 className="font-display font-bold text-3xl">Demo Order Confirmed</h1>
          <p className="font-mono text-sm bg-zinc-100 py-2 px-4 inline-block">
            Order ID: {confirmed.orderNumber}
          </p>
          <p className="text-sm text-zinc-600">
            This is a demonstration checkout flow—no real payment was processed. Your order record
            has been saved to your Account history.
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <Link
              to="/account"
              className="bg-black text-[#FFD400] font-bold text-xs uppercase tracking-wider px-6 py-3"
            >
              View Order History
            </Link>
            <Link
              to="/shop"
              className="border border-black font-bold text-xs uppercase tracking-wider px-6 py-3"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-zinc-100 text-black min-h-screen py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white border border-zinc-200 p-8">
          <h1 className="font-display font-bold text-3xl mb-2">Checkout Demonstration</h1>
          <p className="text-xs font-mono text-zinc-500 mb-6 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" /> DEMO FLOW — NO REAL PAYMENT PROVIDER CONNECTED
          </p>

          {cart.length === 0 ? (
            <div className="py-10 space-y-4">
              <p className="text-zinc-600">Your bag is empty.</p>
              <Link
                to="/shop"
                className="inline-block bg-black text-[#FFD400] px-6 py-3 text-xs font-bold uppercase"
              >
                Return to Shop
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase mb-1">Full Name</label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full border border-zinc-300 px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase mb-1">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-zinc-300 px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase mb-1">Street Address</label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full border border-zinc-300 px-3 py-2.5 text-sm"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase mb-1">City</label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full border border-zinc-300 px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase mb-1">Country</label>
                  <input
                    type="text"
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    className="w-full border border-zinc-300 px-3 py-2.5 text-sm"
                  />
                </div>
              </div>
              {error && <p className="text-xs text-red-600">{error}</p>}
              <button
                type="submit"
                className="w-full bg-[#FFD400] hover:bg-[#F2C200] text-black font-bold text-sm uppercase tracking-wider py-4 cursor-pointer"
              >
                Place Demo Order — ${cartTotal.toFixed(2)}
              </button>
            </form>
          )}
        </div>

        <div className="lg:col-span-5 bg-black text-white p-8 h-fit space-y-5">
          <h2 className="font-display font-bold text-xl text-[#FFD400]">Order Summary</h2>
          <div className="space-y-3 divide-y divide-zinc-800">
            {cart.map(({ product, quantity }) => (
              <div key={product.id} className="pt-3 flex justify-between text-sm">
                <span>
                  {product.name} <span className="text-zinc-400">x{quantity}</span>
                </span>
                <span className="font-mono">${(product.price * quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="pt-4 border-t border-zinc-800 flex justify-between font-display font-bold text-xl">
            <span>Total</span>
            <span className="text-[#FFD400]">${cartTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}