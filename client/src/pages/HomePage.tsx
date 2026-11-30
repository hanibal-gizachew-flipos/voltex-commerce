import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Cpu, Layers, Shield, Sparkles, Truck, Zap } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { HeroScene3D } from '../components/HeroScene3D';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';
import {
  CyberCircuitBackdrop,
  HardwareAnatomySVG,
  IsometricCube3D,
  TechWaveDivider,
} from '../components/CyberDecor';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const { products, apiBase, showToast } = useStore();
  const pageRef = useRef<HTMLDivElement>(null);
  const [vipEmail, setVipEmail] = useState('');

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance
      gsap.from('.hero-stagger', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
      });

      // Continuous up & down scrub parallax for floating 3D cubes
      gsap.to('.parallax-float-up', {
        y: -90,
        rotation: 28,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to('.parallax-float-down', {
        y: 80,
        rotation: -24,
        ease: 'none',
        scrollTrigger: {
          trigger: '.anatomy-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Horizontal product rail glides left/right as you scroll up or down
      gsap.fromTo(
        '.horizontal-scroll-rail',
        { xPercent: 8 },
        {
          xPercent: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: '.horizontal-showcase',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.1,
          },
        }
      );

      // Dynamic bidirectional reveal (plays going down, reverses going up)
      gsap.utils.toArray<HTMLElement>('.dynamic-flow').forEach((el) => {
        gsap.from(el, {
          y: 42,
          scale: 0.97,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            end: 'bottom 15%',
            toggleActions: 'play reverse play reverse',
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const featured = products.filter((p) => p.section.includes('featured')).slice(0, 4);
  const trending = products.filter((p) => p.section.includes('trending')).slice(0, 4);
  const bestsellers = products.filter((p) => p.section.includes('bestsellers')).slice(0, 4);
  const newArrivals = products.filter((p) => p.section.includes('new')).slice(0, 4);
  const deals = products.filter((p) => p.section.includes('deals')).slice(0, 3);

  const handleVipJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vipEmail.includes('@')) return;
    try {
      await fetch(`${apiBase}/api/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: vipEmail }),
      });
    } catch {
      // fallback
    }
    setVipEmail('');
    showToast('Joined VOLTEX Inner Circle!');
  };

  return (
    <div ref={pageRef} className="overflow-x-hidden">
      {/* 1. CINEMATIC 3D HERO */}
      <section className="hero-section relative bg-[#09090B] cyber-grid-dark overflow-hidden">
        <CyberCircuitBackdrop className="absolute inset-x-0 bottom-4 w-full h-56 opacity-70" />

        {/* Parallax Floating 3D Isometric Cubes */}
        <div className="parallax-float-up hidden lg:block absolute top-14 right-10 z-20 pointer-events-none opacity-90">
          <IsometricCube3D className="w-24 h-24" />
        </div>
        <div className="parallax-float-up hidden lg:block absolute bottom-16 left-6 z-20 pointer-events-none opacity-75">
          <IsometricCube3D className="w-16 h-16" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-20 grid lg:grid-cols-12 items-center gap-8 relative z-10">
          <div className="lg:col-span-6 space-y-6">
            <div className="hero-stagger inline-flex items-center gap-2 bg-zinc-900/90 border border-[#FFD400]/40 px-3.5 py-1.5 text-xs font-mono text-[#FFD400]">
              <Sparkles className="w-3.5 h-3.5" />
              SERIES-04 // REAL-TIME 3D HARDWARE ECOSYSTEM
            </div>
            <h1 className="hero-stagger font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.98] text-white">
              ENGINEERED FOR <span className="text-[#FFD400]">HIGH</span>{' '}
              <span className="text-stroke-volt">VOLTAGE</span> LIVING.
            </h1>
            <p className="hero-stagger text-zinc-300 text-base sm:text-lg max-w-xl leading-relaxed">
              Studio-grade beryllium acoustics, 8,000Hz Hall-effect decks, and forged obsidian
              utility crafted with industrial agency precision.
            </p>
            <div className="hero-stagger flex flex-wrap gap-4 pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-[#FFD400] hover:bg-[#F2C200] text-black font-tech font-bold text-sm uppercase tracking-wider px-8 py-4 transition-transform hover:-translate-y-0.5 shadow-[0_0_30px_rgba(255,212,0,0.3)]"
              >
                Shop Collection <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 border border-zinc-700 hover:border-[#FFD400] text-white font-tech font-bold text-sm uppercase tracking-wider px-8 py-4 transition-colors"
              >
                Explore Blueprint
              </Link>
            </div>

            <div className="hero-stagger grid grid-cols-3 gap-4 pt-6 border-t border-zinc-800/80 max-w-md">
              <div>
                <p className="font-display font-extrabold text-2xl text-[#FFD400]">4.9★</p>
                <p className="text-xs font-mono text-zinc-400">PRO RATING</p>
              </div>
              <div>
                <p className="font-display font-extrabold text-2xl text-white">48H</p>
                <p className="text-xs font-mono text-zinc-400">DISPATCH</p>
              </div>
              <div>
                <p className="font-display font-extrabold text-2xl text-white">2YR</p>
                <p className="text-xs font-mono text-zinc-400">ARMOR CARE</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="animate-pulse-ring absolute inset-8 bg-[#FFD400]/15 blur-3xl rounded-full pointer-events-none" />
            <HeroScene3D />
            <p className="text-center text-[11px] font-mono text-[#FFD400]/80 -mt-3">
              [ MOVE CURSOR TO ROTATE REAL-TIME 3D REACTOR CORE ]
            </p>
          </div>
        </div>
      </section>

      {/* 2. KINETIC TICKER */}
      <div className="bg-[#FFD400] text-black py-3.5 overflow-hidden border-y border-black">
        <div className="animate-marquee font-tech font-bold text-sm uppercase tracking-[0.2em]">
          {Array.from({ length: 8 }).map((_, idx) => (
            <span key={idx} className="mx-6 flex items-center gap-4">
              <span>PRECISION HARDWARE</span>
              <span>//</span>
              <span>SPATIAL AUDIO</span>
              <span>//</span>
              <span>8000HZ GAMING</span>
              <span>//</span>
              <span>VOLTEX LABS</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3. FEATURED CATEGORIES */}
      <section className="bg-white text-black cyber-grid-light py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 dynamic-flow">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                01 // HARDWARE DIVISIONS
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl mt-1">
                SHOP BY <span className="text-stroke-dark">DIVISION</span>
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-sm font-tech font-bold uppercase tracking-wider flex items-center gap-1 hover:text-zinc-600"
            >
              View Full Catalog <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
            {[
              { name: 'Electronics', type: 'headphones' as const },
              { name: 'Gaming', type: 'keyboard' as const },
              { name: 'Accessories', type: 'watch' as const },
              { name: 'Home & Living', type: 'speaker' as const },
              { name: 'Fashion', type: 'jacket' as const },
              { name: 'Lifestyle', type: 'backpack' as const },
            ].map((cat) => (
              <Link
                key={cat.name}
                to={`/shop?category=${encodeURIComponent(cat.name)}`}
                className="group bg-[#0B0B0F] text-white p-4 border border-zinc-800 hover:border-[#FFD400] transition-all flex flex-col items-center text-center relative overflow-hidden"
              >
                <span className="absolute top-1.5 right-2 font-mono text-[10px] text-zinc-600 group-hover:text-[#FFD400]">
                  ↗
                </span>
                <div className="w-24 h-20 mb-3 group-hover:scale-110 transition-transform duration-300">
                  <ProductVisual type={cat.type} />
                </div>
                <span className="font-tech font-bold text-sm uppercase tracking-wider group-hover:text-[#FFD400]">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ANGLED TECH TRANSITION */}
      <TechWaveDivider topColor="#FFFFFF" bottomColor="#09090B" />

      {/* 4. 3D EXPLODED HARDWARE ANATOMY SECTION (Scroll-Scrubbed Parallax) */}
      <section className="anatomy-section relative bg-[#09090B] text-white py-20 overflow-hidden">
        <div className="parallax-float-down hidden lg:block absolute top-10 left-10 pointer-events-none opacity-60">
          <IsometricCube3D className="w-20 h-20" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-6 dynamic-flow">
            <HardwareAnatomySVG className="w-full max-w-lg mx-auto" />
          </div>

          <div className="lg:col-span-6 space-y-6 dynamic-flow">
            <span className="font-mono text-xs uppercase tracking-widest bg-[#FFD400] text-black px-3 py-1 font-bold inline-block">
              INTERNAL ARCHITECTURE
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-tight">
              ZERO PLASTIC FILLER. <span className="text-[#FFD400]">PURE TELEMETRY.</span>
            </h2>
            <p className="text-zinc-400 leading-relaxed">
              Every VOLTEX flagship is built around three signature layers: forged CNC chassis
              armor, custom beryllium or Hall-effect magnetic sensors, and solid-state power
              regulation.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              {[
                { label: '0.1MM ACTUATION', desc: 'Adjustable magnetic Hall-effect switches.' },
                { label: '160W GAN III', desc: 'Real-time OLED wattage monitoring.' },
              ].map((stat) => (
                <div key={stat.label} className="border border-zinc-800 bg-zinc-900/60 p-4">
                  <p className="font-mono text-xs font-bold text-[#FFD400]">{stat.label}</p>
                  <p className="text-xs text-zinc-400 mt-1">{stat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HORIZONTAL SCROLL-SCRUBBED SHOWCASE */}
      <section className="horizontal-showcase bg-[#0E0E13] border-y border-zinc-800 py-14 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6 flex items-center justify-between">
          <p className="font-mono text-xs text-[#FFD400] uppercase tracking-widest">
            // SCROLL-LINKED 3D STUDIO RAIL
          </p>
          <span className="font-mono text-xs text-zinc-500">SCROLL UP OR DOWN</span>
        </div>
        <div className="horizontal-scroll-rail flex gap-6 px-6 w-max">
          {products.slice(0, 7).map((p) => (
            <Link
              key={p.id}
              to={`/product/${p.id}`}
              className="w-64 shrink-0 bg-zinc-950 border border-zinc-800 hover:border-[#FFD400] p-4 transition-colors group"
            >
              <div className="h-36 bg-black p-3 mb-3">
                <ProductVisual
                  type={p.visualType}
                  className="w-full h-full group-hover:scale-110 transition-transform"
                />
              </div>
              <p className="font-mono text-[10px] text-[#FFD400]">{p.category}</p>
              <p className="font-tech font-bold text-sm text-white truncate">{p.name}</p>
              <p className="font-display font-bold text-base text-zinc-300 mt-1">${p.price}</p>
            </Link>
          ))}
        </div>
      </section>

      <TechWaveDivider topColor="#0E0E13" bottomColor="#F4F4F5" />

      {/* 5. FEATURED RELEASES */}
      <section className="bg-zinc-100 text-black py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 dynamic-flow">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                02 // CURATED FLAGSHIPS
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl mt-1">
                Featured Releases
              </h2>
            </div>
            <Link to="/shop" className="text-sm font-tech font-bold uppercase underline">
              Explore All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. NEW ARRIVALS */}
      <section className="bg-white text-black py-16 sm:py-20 border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 dynamic-flow">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                03 // FRESH FROM LABS
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl mt-1">
                New Arrivals
              </h2>
            </div>
            <Link to="/shop" className="text-sm font-tech font-bold uppercase underline">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. EXCLUSIVE DEALS BANNER */}
      <section className="bg-[#09090B] text-white py-20 cyber-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 dynamic-flow">
          <div className="bg-[#FFD400] text-black p-8 sm:p-12 grid lg:grid-cols-12 items-center gap-8 mb-12 border-2 border-black shadow-[10px_10px_0px_#27272A]">
            <div className="lg:col-span-7 space-y-3">
              <span className="font-mono text-xs font-bold uppercase tracking-widest bg-black text-[#FFD400] px-3 py-1 inline-block">
                FLASH HARDWARE EVENT
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl">
                SAVE UP TO 25% ON SERIES-04 BUNDLES.
              </h2>
              <p className="text-sm sm:text-base text-zinc-800 max-w-xl">
                Limited production allocation across Hall-effect keyboards, GaN stations, and
                carbon esports mice.
              </p>
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <Link
                to="/shop"
                className="bg-black text-[#FFD400] hover:bg-zinc-900 font-tech font-bold text-sm uppercase tracking-wider px-8 py-4 inline-flex items-center gap-2"
              >
                Claim Deals <Zap className="w-4 h-4 fill-[#FFD400]" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {deals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. TRENDING & BEST SELLERS */}
      <section className="bg-white text-black py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          <div className="dynamic-flow">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              04 // IN HIGH DEMAND
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl mt-1 mb-8">
              Trending Now
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {trending.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>

          <div className="dynamic-flow">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              05 // TOP RATED
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl mt-1 mb-8">
              Best Sellers
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {bestsellers.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. WHY VOLTEX, TESTIMONIALS & VIP NEWSLETTER */}
      <section className="bg-[#0B0B0F] text-white py-20 border-t border-zinc-800 relative overflow-hidden">
        <CyberCircuitBackdrop className="absolute inset-x-0 top-0 w-full h-56 opacity-40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid md:grid-cols-3 gap-6 mb-16 dynamic-flow">
            {[
              {
                icon: Cpu,
                title: 'Flagship Engineering',
                desc: 'CNC aluminum, beryllium acoustic drivers, and GaN III silicon tested beyond industry limits.',
              },
              {
                icon: Truck,
                title: '48-Hour Dispatch',
                desc: 'Automated fulfillment centers ship tracked orders worldwide within two business days.',
              },
              {
                icon: Shield,
                title: '2-Year Armor Warranty',
                desc: 'Every VOLTEX device includes direct hardware replacement coverage.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-zinc-900/70 border border-zinc-800 p-7 space-y-3">
                <item.icon className="w-7 h-7 text-[#FFD400]" />
                <h3 className="font-tech font-bold text-xl">{item.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 mb-6">
            <Layers className="w-4 h-4 text-[#FFD400]" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#FFD400]">
              VERIFIED CREATORS & GAMERS
            </span>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-16 dynamic-flow">
            {[
              {
                quote:
                  'The KINETIC-75 feels like a custom $500 board straight out of the box. Rapid trigger response is insane.',
                author: 'Marcus V. — Competitive FPS Player',
              },
              {
                quote:
                  'AeroCore X1 replaced both my studio monitors on travel shoots and my daily ANC commuter headphones.',
                author: 'Elena K. — Sound Director',
              },
              {
                quote:
                  'Finally an e-commerce gear brand where the industrial design matches the spec sheet.',
                author: 'Devon R. — Industrial Designer',
              },
            ].map((t) => (
              <div key={t.author} className="bg-black border border-zinc-800 p-6 space-y-4">
                <p className="text-sm text-zinc-300 leading-relaxed">"{t.quote}"</p>
                <p className="font-mono text-xs text-[#FFD400]">{t.author}</p>
              </div>
            ))}
          </div>

          {/* Dedicated VIP Newsletter Card */}
          <div className="bg-zinc-950 border border-[#FFD400]/50 p-8 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 dynamic-flow">
            <div>
              <p className="font-mono text-xs text-[#FFD400] uppercase tracking-widest">
                VOLTEX INNER CIRCLE
              </p>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl mt-1">
                UNLOCK EARLY ACCESS TO SERIES-05 DROPS
              </h3>
            </div>
            <form onSubmit={handleVipJoin} className="flex w-full lg:w-auto min-w-[280px] sm:min-w-[380px]">
              <input
                type="email"
                required
                value={vipEmail}
                onChange={(e) => setVipEmail(e.target.value)}
                placeholder="Enter your email..."
                className="flex-1 bg-zinc-900 border border-zinc-700 px-4 py-3.5 text-sm text-white outline-none focus:border-[#FFD400]"
              />
              <button
                type="submit"
                className="bg-[#FFD400] hover:bg-[#F2C200] text-black font-tech font-bold text-xs uppercase tracking-wider px-6 py-3.5 cursor-pointer"
              >
                Join Drops
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}