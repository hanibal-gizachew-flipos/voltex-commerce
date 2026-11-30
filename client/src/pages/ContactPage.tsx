import { useState } from 'react';
import { ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const FAQS = [
  {
    q: 'How fast does VOLTEX ship international orders?',
    a: 'All in-stock hardware dispatches within 48 hours via tracked express courier. Orders over $150 qualify for free delivery.',
  },
  {
    q: 'Is payment processing live on this demo website?',
    a: 'No—this application is a full-stack e-commerce demonstration. Checkout records demo orders cleanly without charging real cards.',
  },
  {
    q: 'What is covered under the 2-Year Armor Warranty?',
    a: 'Hardware defects, battery degradation below 80%, and magnetic switch malfunctions are replaced directly at zero cost.',
  },
];

export function ContactPage() {
  const { apiBase, showToast } = useStore();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email.includes('@') || !form.message) {
      setError('Please complete your name, a valid email, and a message.');
      return;
    }
    setError('');
    try {
      await fetch(`${apiBase}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
    } catch {
      // Demo fallback
    }
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    showToast('Support message sent!');
  };

  return (
    <div className="bg-zinc-100 text-black min-h-screen py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest bg-[#FFD400] px-2.5 py-1 font-bold">
            SUPPORT TERMINAL
          </span>
          <h1 className="font-display font-bold text-4xl">Get in Touch</h1>
          <p className="text-zinc-600 text-sm leading-relaxed">
            Questions about technical specifications, bulk creator orders, or warranty claims? Our
            engineering support team replies within 24 hours.
          </p>

          <div className="space-y-4 pt-2 text-sm">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5" /> support@voltex-commerce.demo
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5" /> +1 (800) 555-0199
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5" /> 740 Innovation Way, Tech District
            </div>
          </div>

          <div className="pt-6 space-y-3">
            <h3 className="font-display font-bold text-xl">Frequently Asked Questions</h3>
            {FAQS.map((item, idx) => (
              <div key={item.q} className="bg-white border border-zinc-200">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-4 text-left font-semibold text-sm flex items-center justify-between cursor-pointer"
                >
                  {item.q}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFaq === idx && (
                  <p className="px-4 pb-4 text-xs text-zinc-600 leading-relaxed">{item.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-zinc-200 p-8">
          <h2 className="font-display font-bold text-2xl mb-6">Send a Direct Message</h2>
          {sent && (
            <div className="mb-6 bg-[#FFD400] border border-black p-4 text-sm font-semibold">
              Message received! Our support specialists will reply shortly.
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase mb-1">Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-zinc-300 px-3 py-2.5 text-sm outline-none focus:border-black"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase mb-1">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-zinc-300 px-3 py-2.5 text-sm outline-none focus:border-black"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-mono uppercase mb-1">Subject</label>
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Order inquiry, product specs..."
                className="w-full border border-zinc-300 px-3 py-2.5 text-sm outline-none focus:border-black"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase mb-1">Message</label>
              <textarea
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full border border-zinc-300 px-3 py-2.5 text-sm outline-none focus:border-black"
              />
            </div>
            {error && <p className="text-xs text-red-600">{error}</p>}
            <button
              type="submit"
              className="bg-black hover:bg-[#FFD400] text-white hover:text-black font-bold text-sm uppercase tracking-wider px-8 py-3.5 transition-colors cursor-pointer"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}