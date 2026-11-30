import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Footer() {
  const { apiBase, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || !email.includes('.')) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    try {
      await fetch(`${apiBase}/api/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
    } catch {
      // Demo fallback
    }
    setEmail('');
    showToast('Subscribed to VOLTEX updates!');
  };

  return (
    <footer className="bg-[#060608] border-t border-zinc-800 text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#FFD400] flex items-center justify-center rounded-sm">
              <Zap className="w-4 h-4 text-black fill-black" />
            </div>
            <span className="font-display font-bold text-xl text-white">
              VOLT<span className="text-[#FFD400]">EX</span>
            </span>
          </div>
          <p className="text-sm leading-relaxed">
            Precision-engineered hardware, spatial audio, and urban utility crafted for creators
            and high-velocity lifestyles.
          </p>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-[#FFD400] mb-4">
            Navigation
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/shop" className="hover:text-white">Shop Catalog</Link></li>
            <li><Link to="/about" className="hover:text-white">Brand Story</Link></li>
            <li><Link to="/contact" className="hover:text-white">Support & FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-[#FFD400] mb-4">
            Categories
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/shop?category=Electronics" className="hover:text-white">Electronics</Link></li>
            <li><Link to="/shop?category=Gaming" className="hover:text-white">Gaming Gear</Link></li>
            <li><Link to="/shop?category=Home%20%26%20Living" className="hover:text-white">Home & Living</Link></li>
            <li><Link to="/shop?category=Fashion" className="hover:text-white">Tech Fashion</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-[#FFD400] mb-4">
            Drop Alerts
          </h4>
          <p className="text-sm mb-3">Early access to limited hardware releases and exclusive deals.</p>
          <form onSubmit={handleSubscribe} className="flex">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="flex-1 bg-zinc-900 border border-zinc-800 px-3 py-2.5 text-sm text-white outline-none focus:border-[#FFD400]"
            />
            <button
              type="submit"
              className="bg-[#FFD400] hover:bg-[#F2C200] text-black px-4 flex items-center justify-center cursor-pointer"
              aria-label="Subscribe"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
          {error && <p className="text-xs text-red-400 mt-1.5">{error}</p>}
        </div>
      </div>

      <div className="border-t border-zinc-900 py-6 px-4 sm:px-6 text-xs flex flex-col sm:flex-row items-center justify-between max-w-7xl mx-auto gap-3">
        <p>© {new Date().getFullYear()} VOLTEX Commerce Demo. Built with React, Three.js, GSAP & Node.</p>
        <p className="font-mono text-zinc-500">YELLOW // BLACK // PRECISION</p>
      </div>
    </footer>
  );
}