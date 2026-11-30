import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Shield, Zap } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="bg-[#09090B] text-white min-h-screen">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 border-b border-zinc-800">
        <span className="font-mono text-xs uppercase tracking-widest text-[#FFD400]">
          ABOUT VOLTEX LABS
        </span>
        <h1 className="font-display font-bold text-4xl sm:text-6xl mt-3 max-w-4xl leading-tight">
          BUILT AT THE INTERSECTION OF <span className="text-[#FFD400]">INDUSTRIAL DESIGN</span>{' '}
          AND VELOCITY.
        </h1>
        <p className="text-zinc-400 text-lg mt-6 max-w-2xl leading-relaxed">
          VOLTEX started with a simple frustration: flagship tech either looked fragile and sterile,
          or cluttered with plastic RGB. We craft enduring obsidian-and-volt hardware engineered to
          outperform on day 1,000 just like day one.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid md:grid-cols-3 gap-6">
        {[
          {
            icon: Zap,
            stat: '140,000+',
            title: 'Active Setups Worldwide',
            desc: 'Powering desks, studios, and esports arenas across 42 countries.',
          },
          {
            icon: Cpu,
            stat: '0.1mm',
            title: 'Hall-Effect Precision',
            desc: 'Custom magnetic switches and beryllium acoustics calibrated in-house.',
          },
          {
            icon: Shield,
            stat: '99.4%',
            title: 'Zero-Defect Rate',
            desc: 'Every batch undergoes 72-hour thermal and acoustic stress verification.',
          },
        ].map((item) => (
          <div key={item.title} className="bg-zinc-900/60 border border-zinc-800 p-8 space-y-3">
            <item.icon className="w-7 h-7 text-[#FFD400]" />
            <p className="font-display font-bold text-4xl text-[#FFD400]">{item.stat}</p>
            <h3 className="font-display font-bold text-xl">{item.title}</h3>
            <p className="text-sm text-zinc-400">{item.desc}</p>
          </div>
        ))}
      </section>

      <section className="bg-white text-black py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl space-y-3">
            <h2 className="font-display font-bold text-3xl sm:text-4xl">
              Ready to upgrade your ecosystem?
            </h2>
            <p className="text-zinc-600">
              Explore our complete Series-04 lineup with instant search, live filtering, and 3D
              inspection.
            </p>
          </div>
          <Link
            to="/shop"
            className="bg-black text-[#FFD400] font-bold text-sm uppercase tracking-wider px-8 py-4 inline-flex items-center gap-2"
          >
            Browse Catalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}