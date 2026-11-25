import React, { useState, useMemo } from 'react';
import {
  Coffee,
  Rocket,
  Menu,
  X,
  Atom,
  Sparkles,
  Sun,
  Snowflake,
  Moon,
  Orbit,
  Satellite,
  Check,
  Zap,
  ShieldCheck,
  Clock,
  Sprout,
  Star,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  Radio,
  Compass
} from 'lucide-react';

// ==========================================
// DATA: COSMIC MENU ITEMS & TESTIMONIALS
// ==========================================
const MENU_ITEMS = [
  {
    id: 'quantum-cold-brew',
    name: 'Quantum Cold Brew',
    category: 'Cold Brews',
    price: 9.0,
    tag: 'Zero-G Steeped',
    accent: 'cyan',
    icon: Atom,
    description:
      'Steeped for 36 hours in pressurized cryo-chambers with hints of blue spirulina, vanilla nebula pod, and silky oat micro-foam.'
  },
  {
    id: 'andromeda-velvet-latte',
    name: 'Andromeda Velvet Latte',
    category: 'Hot Elixirs',
    price: 10.5,
    tag: 'Bestseller',
    accent: 'purple',
    icon: Sparkles,
    description:
      'Double ristretto layered with ube-infused starlight milk, edible silver stardust, and a warm cardamom-amber glaze.'
  },
  {
    id: 'solar-flare-macchiato',
    name: 'Solar Flare Macchiato',
    category: 'Hot Elixirs',
    price: 8.75,
    tag: 'High Voltage',
    accent: 'amber',
    icon: Sun,
    description:
      'High-voltage dark roast kissed with caramelized blood orange zest, smoked Martian honey, and a velvety crema crown.'
  },
  {
    id: 'europa-cryo-matcha',
    name: 'Europa Cryo-Matcha',
    category: 'Cold Brews',
    price: 11.0,
    tag: 'Sub-Zero',
    accent: 'cyan',
    icon: Snowflake,
    description:
      'Ceremonial-grade emerald matcha whisked with chilled coconut cloud foam and crisp peppermint glacier crystals.'
  },
  {
    id: 'dark-matter-mocha',
    name: 'Dark Matter Mocha',
    category: 'Hot Elixirs',
    price: 9.25,
    tag: '85% Cacao',
    accent: 'purple',
    icon: Moon,
    description:
      'Single-asteroid cacao melted into volcanic espresso with activated charcoal, sea salt, and toasted marshmallow nebulae.'
  },
  {
    id: 'saturn-ring-croissant',
    name: 'Saturn Ring Croissant',
    category: 'Pastries',
    price: 7.5,
    tag: 'Orbital Bakery',
    accent: 'amber',
    icon: Orbit,
    description:
      'Flaky 72-layer laminated pastry encircled by a golden praline halo and filled with warm salted-caramel custard.'
  },
  {
    id: 'supernova-cortado',
    name: 'Supernova Cortado',
    category: 'Hot Elixirs',
    price: 8.5,
    tag: 'Station Choice',
    accent: 'amber',
    icon: Zap,
    description:
      'Equal parts micro-gravity roasted espresso and silky steamed nebula milk dusted with toasted cinnamon meteor powder.'
  },
  {
    id: 'comet-tail-tart',
    name: 'Comet Tail Starfruit Tart',
    category: 'Pastries',
    price: 8.0,
    tag: 'Hydroponic',
    accent: 'cyan',
    icon: Star,
    description:
      'Crisp almond-asteroid crust filled with whipped yuzu-starfruit curd and glazed with shimmering honey-amber nectar.'
  }
];

const CATEGORIES = ['All', 'Hot Elixirs', 'Cold Brews', 'Pastries'];

const TESTIMONIALS = [
  {
    id: 1,
    initials: 'KV',
    name: 'Cmdr. Kaelen Vance',
    role: 'Freighter Pilot • Ares-VII',
    gradient: 'from-purple-500 to-cyan-400',
    quote:
      'Nothing beats watching a terrestrial sunrise from Observation Deck 4 with a steaming Andromeda Velvet Latte in a magnetic mug.'
  },
  {
    id: 2,
    initials: 'SL',
    name: 'Dr. Sora Lin',
    role: 'Exo-Botanist • Lunar Gate',
    gradient: 'from-cyan-400 to-amber-400',
    quote:
      'The Quantum Cold Brew kept our entire astrometrics team sharp during the Perseid meteor alignment. Truly out of this world.'
  },
  {
    id: 3,
    initials: 'JR',
    name: 'Jaxon Reyes',
    role: 'Orbital Tourist • Earth Sector',
    gradient: 'from-amber-400 to-purple-500',
    quote:
      'Fastest airlock drone delivery in the sector. My Saturn Ring Croissant arrived warm before my shuttle even finished depressurizing!'
  }
];

// ==========================================
// MAIN APP COMPONENT
// ==========================================
export default function App() {
  // Navigation & Drawer States
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cartOpen, setCartOpen] = useState(false);

  // Cart & Drone Dispatch States
  const [cart, setCart] = useState([
    {
      id: 'andromeda-velvet-latte',
      name: 'Andromeda Velvet Latte',
      price: 10.5,
      quantity: 1
    }
  ]);
  const [commanderName, setCommanderName] = useState('');
  const [dockingBay, setDockingBay] = useState('Observation Deck A (Zero-G)');
  const [orderDispatched, setOrderDispatched] = useState(false);
  const [lastOrderSummary, setLastOrderSummary] = useState(null);

  // Filtered menu items based on active category pill
  const filteredMenu = useMemo(() => {
    if (selectedCategory === 'All') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  // Cart totals
  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const totalCredits = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  // Cart Actions
  const addToCart = (item, openDrawer = false) => {
    setOrderDispatched(false);
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, quantity: 1 }];
    });
    if (openDrawer) {
      setCartOpen(true);
    }
  };

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleDispatchDrone = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setLastOrderSummary({
      commander: commanderName.trim() || 'Commander',
      bay: dockingBay,
      count: totalItems,
      credits: totalCredits.toFixed(2)
    });
    setOrderDispatched(true);
    setCart([]);
  };

  const resetDrawer = () => {
    setOrderDispatched(false);
    setCartOpen(false);
  };

  // Helper for accent styling on drink cards
  const getAccentClasses = (accent) => {
    switch (accent) {
      case 'cyan':
        return {
          border: 'hover:border-cyan-400/60 hover:shadow-cyan-500/15',
          iconBg: 'bg-cyan-500/15 text-cyan-400',
          badge: 'text-cyan-300 border-cyan-400/30 bg-cyan-500/10',
          titleHover: 'group-hover:text-cyan-300',
          btnHover: 'hover:bg-cyan-400 hover:text-[#090A0F]'
        };
      case 'amber':
        return {
          border: 'hover:border-amber-400/60 hover:shadow-amber-500/15',
          iconBg: 'bg-amber-500/15 text-amber-400',
          badge: 'text-amber-300 border-amber-400/30 bg-amber-500/10',
          titleHover: 'group-hover:text-amber-300',
          btnHover: 'hover:bg-amber-400 hover:text-[#090A0F]'
        };
      default:
        return {
          border: 'hover:border-purple-400/60 hover:shadow-purple-500/15',
          iconBg: 'bg-purple-500/15 text-purple-400',
          badge: 'text-purple-300 border-purple-400/30 bg-purple-500/10',
          titleHover: 'group-hover:text-purple-300',
          btnHover: 'hover:bg-purple-500 hover:text-white'
        };
    }
  };

  return (
    <div className="min-h-screen bg-[#090A0F] text-slate-200 font-sans antialiased selection:bg-purple-500 selection:text-white overflow-x-hidden relative">
      {/* Ambient Cosmic Background Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-[28rem] h-[28rem] bg-purple-600/20 rounded-full blur-[130px]" />
        <div className="absolute top-1/3 -right-40 w-[32rem] h-[32rem] bg-cyan-500/15 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-1/4 w-[26rem] h-[26rem] bg-amber-500/10 rounded-full blur-[130px]" />
      </div>

      {/* ==========================================
          STICKY GLASSMORPHIC NAVBAR
      ========================================== */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#090A0F]/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand Logo */}
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-500 via-cyan-400 to-amber-400 p-[2px] transition-transform duration-300 group-hover:rotate-12">
                <div className="w-full h-full bg-[#090A0F] rounded-[10px] flex items-center justify-center">
                  <Coffee className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              <span className="font-bold text-xl tracking-wider text-white">
                NEBULA{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                  BREWS
                </span>
              </span>
            </a>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
              <a href="#menu" className="hover:text-cyan-400 transition-colors">
                Cosmic Menu
              </a>
              <a href="#lounge" className="hover:text-purple-400 transition-colors">
                Orbital Lounge
              </a>
              <a href="#reviews" className="hover:text-amber-400 transition-colors">
                Transmissions
              </a>
            </nav>

            {/* Right Controls: Airlock Cart Button & Mobile Toggle */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  setOrderDispatched(false);
                  setCartOpen(true);
                }}
                className="relative inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-semibold text-sm shadow-lg shadow-purple-500/25 hover:shadow-cyan-500/40 hover:scale-[1.03] active:scale-95 transition-all cursor-pointer"
              >
                <Rocket className="w-4 h-4" />
                <span className="hidden sm:inline">Airlock Drone</span>
                <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-[#090A0F]/80 text-cyan-300 text-xs font-bold">
                  {totalItems}
                </span>
              </button>

              <button
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle Menu"
                className="md:hidden p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 transition-colors"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0E1019]/95 backdrop-blur-2xl border-b border-white/10 px-4 pt-3 pb-6 space-y-2">
            <a
              href="#menu"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-3 rounded-xl text-base font-medium text-slate-200 hover:bg-white/5 hover:text-cyan-400"
            >
              Cosmic Menu
            </a>
            <a
              href="#lounge"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-3 rounded-xl text-base font-medium text-slate-200 hover:bg-white/5 hover:text-purple-400"
            >
              Orbital Lounge
            </a>
            <a
              href="#reviews"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-3 rounded-xl text-base font-medium text-slate-200 hover:bg-white/5 hover:text-amber-400"
            >
              Transmissions
            </a>
          </div>
        )}
      </header>

      {/* ==========================================
          COSMIC HERO SECTION
      ========================================== */}
      <section className="relative z-10 pt-14 pb-24 lg:pt-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-6">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/5 border border-cyan-400/30 text-cyan-300 text-xs font-semibold uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                Station 09 • Low-Earth Orbit • 408 KM
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
                Fuel Your Voyage Beyond the{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-amber-400">
                  Event Horizon.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Experience micro-gravity roasted Arabica beans infused with starlight botanicals. Whether you are docking after a Mars haul or stargazing from Lunar Deck B, every cup defies gravity.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <a
                  href="#menu"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-semibold text-base shadow-xl shadow-purple-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all text-center"
                >
                  Explore Cosmic Menu
                </a>
                <button
                  onClick={() =>
                    addToCart(
                      {
                        id: 'orbital-pod-pass',
                        name: 'Zero-G Lounge Pod (1 Hr)',
                        price: 15.0
                      },
                      true
                    )
                  }
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-base backdrop-blur-md transition-all flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <Satellite className="w-4 h-4 text-amber-400" />
                  <span>Reserve Docking Pod</span>
                </button>
              </div>

              {/* Station Telemetry */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10 max-w-lg mx-auto lg:mx-0">
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-white">0.00g</p>
                  <p className="text-xs text-slate-400 mt-1">Zero-G Convection</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-cyan-400">42+</p>
                  <p className="text-xs text-slate-400 mt-1">Planetary Blends</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-amber-400">4.99★</p>
                  <p className="text-xs text-slate-400 mt-1">Galactic Rating</p>
                </div>
              </div>
            </div>

            {/* Hero Featured Visual Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md">
                <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-purple-500 via-cyan-400 to-amber-400 opacity-45 blur-xl" />
                <div className="relative rounded-3xl bg-[#10121C] border border-white/15 p-4 shadow-2xl">
                  <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden bg-[#161926] flex flex-col justify-between p-6">
                    {/* Decorative SVG Nebula Cup Illustration */}
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-300 text-xs font-semibold">
                        Micro-Gravity Roast
                      </span>
                      <span className="text-xs font-mono text-cyan-400">TEMP: 93.4°C</span>
                    </div>

                    <div className="my-auto flex items-center justify-center relative">
                      <div className="w-40 h-40 rounded-full bg-gradient-to-tr from-purple-500/30 via-cyan-400/20 to-amber-400/30 blur-2xl absolute" />
                      <div className="relative w-32 h-32 rounded-full border border-cyan-400/30 bg-[#090A0F]/80 flex items-center justify-center shadow-inner">
                        <Coffee className="w-14 h-14 text-amber-400" />
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-[#090A0F]/85 backdrop-blur-md border border-white/10 flex items-center justify-between gap-3">
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-amber-400 font-semibold">
                          Featured Extraction
                        </span>
                        <h3 className="font-bold text-white text-lg">Supernova Cortado</h3>
                      </div>
                      <button
                        onClick={() =>
                          addToCart(
                            MENU_ITEMS.find((i) => i.id === 'supernova-cortado'),
                            true
                          )
                        }
                        className="px-3.5 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-400 text-cyan-300 hover:text-[#090A0F] font-bold text-sm transition-colors cursor-pointer shrink-0"
                      >
                        8.50 CR +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          INTERACTIVE MENU GRID WITH CATEGORY FILTER
      ========================================== */}
      <section id="menu" className="relative z-10 py-20 bg-[#0D0F17]/80 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
            <span className="text-purple-400 font-semibold text-xs uppercase tracking-widest">
              Synthesized & Slow-Dripped
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white">
              Signature Cosmic Elixirs
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Crafted with hyper-oxygenated spring water and rare botanicals harvested from orbital greenhouses.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-lg shadow-purple-500/25'
                      : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Drinks & Pastries Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredMenu.map((item) => {
              const IconComponent = item.icon;
              const accent = getAccentClasses(item.accent);
              return (
                <div
                  key={item.id}
                  className={`group rounded-2xl bg-[#10121C] border border-white/10 p-6 ${accent.border} hover:-translate-y-1.5 transition-all duration-300 shadow-lg flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className={`w-12 h-12 rounded-xl ${accent.iconBg} flex items-center justify-center group-hover:scale-110 transition-transform`}
                      >
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold border ${accent.badge}`}
                      >
                        {item.price.toFixed(2)} CR
                      </span>
                    </div>

                    <div className="mb-2">
                      <span className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                        {item.tag}
                      </span>
                      <h3
                        className={`text-lg font-bold text-white mt-0.5 ${accent.titleHover} transition-colors`}
                      >
                        {item.name}
                      </h3>
                    </div>

                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                      {item.description}
                    </p>
                  </div>

                  <button
                    onClick={() => addToCart(item, false)}
                    className={`w-full py-3 rounded-xl bg-white/5 ${accent.btnHover} font-semibold text-sm text-white transition-colors flex items-center justify-center gap-2 cursor-pointer`}
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add to Drone Bay</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==========================================
          ORBITAL LOUNGE FEATURES SECTION
      ========================================== */}
      <section id="lounge" className="relative z-10 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#111320] via-[#151829] to-[#0E1019] border border-white/10 p-8 sm:p-12 lg:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <span className="inline-block px-3 py-1 rounded-lg bg-amber-500/15 text-amber-400 text-xs font-semibold uppercase tracking-wider">
                  Orbital Lounge & Craft
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                  Why Gravity Holds Earth Coffee Back.
                </h2>
                <p className="text-slate-300 leading-relaxed">
                  On Earth, hot air rises unevenly, scorching the outer shell of a coffee bean before its core awakens. In our orbital drum roasters, beans float suspended in pure zero-gravity suspension—allowing 360-degree infrared thermal perfection.
                </p>

                <div className="space-y-4 pt-2">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">Zero Scorch, Pure Terroir</h4>
                      <p className="text-sm text-slate-400">
                        Every bean rotates freely in micro-gravity for uniform caramelization.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/15 text-purple-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Zap className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">Solar-Powered Extraction</h4>
                      <p className="text-sm text-slate-400">
                        100% fueled by orbital photovoltaic arrays orbiting 408km above Terra.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#090A0F]/80 border border-white/10 p-6 text-center space-y-2">
                  <Compass className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-white">12 Docks</p>
                  <p className="text-xs text-slate-400">Across Moon, Mars & LEO</p>
                </div>
                <div className="rounded-2xl bg-[#090A0F]/80 border border-white/10 p-6 text-center space-y-2 translate-y-4">
                  <Sprout className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-white">Bio-Dome</p>
                  <p className="text-xs text-slate-400">Closed-loop hydroponic farms</p>
                </div>
                <div className="rounded-2xl bg-[#090A0F]/80 border border-white/10 p-6 text-center space-y-2">
                  <Clock className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-white">90 Secs</p>
                  <p className="text-xs text-slate-400">Drone-to-airlock delivery</p>
                </div>
                <div className="rounded-2xl bg-[#090A0F]/80 border border-white/10 p-6 text-center space-y-2 translate-y-4">
                  <ShieldCheck className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-white">Zero-Spill</p>
                  <p className="text-xs text-slate-400">Magnetic capillary cups</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          CREW TESTIMONIALS
      ========================================== */}
      <section id="reviews" className="relative z-10 py-20 bg-[#0D0F17]/70 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-cyan-400 font-semibold text-xs uppercase tracking-widest">
              Sub-Space Comms
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Crew Transmissions</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((review) => (
              <div
                key={review.id}
                className="rounded-2xl bg-[#10121C] border border-white/10 p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex text-amber-400 gap-1">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">"{review.quote}"</p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-tr ${review.gradient} flex items-center justify-center font-bold text-[#090A0F] text-sm shrink-0`}
                  >
                    {review.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{review.name}</p>
                    <p className="text-xs text-slate-400">{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          FOOTER
      ========================================== */}
      <footer className="relative z-10 bg-[#090A0F] border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Coffee className="w-5 h-5 text-cyan-400" />
            <span className="font-bold text-lg text-white tracking-wider">NEBULA BREWS</span>
          </div>
          <p className="text-xs text-slate-500 text-center">
            © 2094 Nebula Brews Interstellar Corp. Station 09, Low-Earth Orbit. All galactic rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs text-cyan-400 font-mono">
            <Radio className="w-4 h-4 animate-pulse" />
            <span>BEACON ONLINE</span>
          </div>
        </div>
      </footer>

      {/* ==========================================
          AIRLOCK DRONE CART DRAWER / ORDERING MODAL
      ========================================== */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#090A0F]/80 backdrop-blur-sm">
          {/* Backdrop click to close */}
          <div className="flex-1" onClick={resetDrawer} />

          {/* Drawer Panel */}
          <div className="w-full max-w-md bg-[#0E1019] border-l border-purple-500/30 h-full flex flex-col justify-between p-6 shadow-2xl overflow-y-auto">
            {/* Drawer Header */}
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white">Airlock Drone Bay</h3>
                    <p className="text-xs text-slate-400">Zero-G Micro-Drone Dispatch</p>
                  </div>
                </div>
                <button
                  onClick={resetDrawer}
                  aria-label="Close Cart Drawer"
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Order Success State */}
              {orderDispatched && lastOrderSummary ? (
                <div className="py-12 text-center space-y-5">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h4 className="text-2xl font-bold text-white">Drone Launched!</h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Affirmative,{' '}
                    <span className="text-cyan-400 font-semibold">
                      {lastOrderSummary.commander}
                    </span>
                    . Micro-Drone #42 is en route to{' '}
                    <span className="text-purple-400 font-semibold">
                      {lastOrderSummary.bay}
                    </span>{' '}
                    with {lastOrderSummary.count} item(s) ({lastOrderSummary.credits} CR).
                  </p>
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-400/20 text-amber-300 text-xs font-semibold">
                    Estimated Airlock Arrival: 90 Seconds
                  </div>
                  <button
                    onClick={resetDrawer}
                    className="w-full py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm transition-colors cursor-pointer"
                  >
                    Return to Station
                  </button>
                </div>
              ) : cart.length === 0 ? (
                /* Empty Cart State */
                <div className="py-16 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-white/5 text-slate-500 flex items-center justify-center">
                    <Rocket className="w-7 h-7" />
                  </div>
                  <h4 className="text-lg font-bold text-white">Drone Bay Empty</h4>
                  <p className="text-sm text-slate-400">
                    Add cosmic elixirs or orbital pastries from the menu to launch a delivery drone.
                  </p>
                  <button
                    onClick={resetDrawer}
                    className="px-6 py-3 rounded-xl bg-purple-600/20 border border-purple-500/40 text-purple-300 font-semibold text-sm hover:bg-purple-600/30 transition-colors cursor-pointer"
                  >
                    Browse Cosmic Menu
                  </button>
                </div>
              ) : (
                /* Cart Items List */
                <div className="py-5 space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-2xl bg-[#141724] border border-white/10 flex items-center justify-between gap-3"
                    >
                      <div>
                        <h4 className="font-semibold text-white text-sm">{item.name}</h4>
                        <p className="text-xs text-cyan-400 font-bold mt-0.5">
                          {(item.price * item.quantity).toFixed(2)} CR
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/15 text-slate-200 flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-5 text-center text-sm font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/15 text-slate-200 flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          aria-label="Remove item"
                          className="w-7 h-7 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 flex items-center justify-center ml-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Dispatch Checkout Form */}
            {!orderDispatched && cart.length > 0 && (
              <form
                onSubmit={handleDispatchDrone}
                className="pt-5 border-t border-white/10 space-y-4"
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Total Galactic Credits</span>
                  <span className="text-xl font-extrabold text-amber-400">
                    {totalCredits.toFixed(2)} CR
                  </span>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    Commander Name
                  </label>
                  <input
                    type="text"
                    required
                    value={commanderName}
                    onChange={(e) => setCommanderName(e.target.value)}
                    placeholder="e.g., Capt. Nova"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    Docking Bay / Sector
                  </label>
                  <select
                    value={dockingBay}
                    onChange={(e) => setDockingBay(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-white/15 text-sm text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option>Observation Deck A (Zero-G)</option>
                    <option>Airlock Bay 04 — Lunar Shuttle</option>
                    <option>Mars Transit Lounge — Pod 12</option>
                    <option>Station 09 Main Promenade</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-sm shadow-lg shadow-purple-500/30 hover:opacity-95 transition-opacity flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Rocket className="w-4 h-4" />
                  <span>Launch Delivery Drone ({totalCredits.toFixed(2)} CR)</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}