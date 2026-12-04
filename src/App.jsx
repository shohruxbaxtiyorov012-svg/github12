import { useState } from "react";

// Haqiqiy SVG Ikonkalar to'plami
const Icons = {
  Cake: ({ className = "w-7 h-7" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" />
      <path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1" />
      <path d="M2 21h20" />
      <path d="M7 8v3" /><path d="M12 8v3" /><path d="M17 8v3" />
      <path d="M7 4h.01" /><path d="M12 4h.01" /><path d="M17 4h.01" />
    </svg>
  ),
  Sparkles: ({ className = "w-5 h-5" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    </svg>
  ),
  Heart: ({ className = "w-5 h-5", filled = false }) => (
    <svg viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  ),
  Star: ({ className = "w-4 h-4" }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  ),
  ShoppingBag: ({ className = "w-5 h-5" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  ),
  User: ({ className = "w-5 h-5" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  Eye: ({ className = "w-5 h-5" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  EyeOff: ({ className = "w-5 h-5" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" x2="22" y1="2" y2="22" />
    </svg>
  ),
  ArrowRight: ({ className = "w-5 h-5" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
    </svg>
  ),
  CheckCircle: ({ className = "w-5 h-5" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  Search: ({ className = "w-5 h-5" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
    </svg>
  ),
  Phone: ({ className = "w-5 h-5" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  MapPin: ({ className = "w-5 h-5" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" />
    </svg>
  ),
  ShieldCheck: ({ className = "w-7 h-7" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" />
    </svg>
  ),
  Gift: ({ className = "w-7 h-7" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="20 12 20 22 4 22 4 12" /><rect width="20" height="5" x="2" y="7" /><line x1="12" x2="12" y1="22" y2="7" /><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" /><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
    </svg>
  ),
  Instagram: ({ className = "w-8 h-8" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  ),
  YouTube: ({ className = "w-8 h-8" }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
  Telegram: ({ className = "w-8 h-8" }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  ),
  TikTok: ({ className = "w-8 h-8" }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  ),
  X: ({ className = "w-6 h-6" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 6 6 18" /><path d="m6 6 12 12" />
    </svg>
  ),
  Award: ({ className = "w-7 h-7" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  ),
  Clock: ({ className = "w-7 h-7" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
  )
};

const cakes = [
  { title: "Tug'ilgan kun torti", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800", description: "Bayramingiz uchun eksklyuziv dizayndagi nafis tort.", badge: "Hit savdo", category: "Bayram", rating: "5.0" },
  { title: "Shokoladli tort", image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=800", description: "Belgiya shokoladi va mayin ganash kremi uyg'unligi.", badge: "Premium", category: "Shokolad", rating: "4.9" },
  { title: "Qulupnayli tort", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800", description: "Yangi uzilgan qulupnaylar va mascarpone kremi.", badge: "Yangi", category: "Mevali", rating: "5.0" },
  { title: "Kremli tort", image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=800", description: "Og'izda eruvchi vanilli biskvit va yengil krem.", badge: "Klassik", category: "Krem", rating: "4.8" },
  { title: "Medovik", image: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=800", description: "Tabiiy tog' asali bilan pishirilgan 12 qatlamli shirinlik.", badge: "Sevimli", category: "An'anaviy", rating: "5.0" },
  { title: "Bayram torti", image: "https://images.unsplash.com/photo-1542826438-bd32f43d626f?w=800", description: "To'y, yubiley va unutilmas kunlar uchun maxsus bezak.", badge: "VIP", category: "Bayram", rating: "5.0" },
  { title: "Desert", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800", description: "Kofe va choy davralari uchun nafis fransuzcha desert.", badge: "Nafis", category: "Desert", rating: "4.9" },
  { title: "Mevali desert", image: "https://images.unsplash.com/photo-1464195244916-405fa0a82545?w=800", description: "Vitaminlarga boy rezavor mevalar bilan boyitilgan shirinlik.", badge: "Yengil", category: "Mevali", rating: "4.9" },
  { title: "Maxsus tort", image: "https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=800", description: "Sizning g'oyangiz va suratingiz asosida individual dizayn.", badge: "Individual", category: "Maxsus", rating: "5.0" }
];

const reviews = [
  { name: "Madina Rahimova", text: "Qizimning tug'ilgan kuni uchun buyurtma bergandik. Tort ham juda chiroyli, ham og'izda erivchi darajada mazali chiqdi. Rahmat!", rating: 5, date: "Kecha" },
  { name: "Jasur Bekzodov", text: "Yetkazib berish o'z vaqtida, qadoqlanishi esa ajoyib darajada premium. Shokoladli tort barchaga manzur keldi!", rating: 5, date: "3 kun oldin" },
  { name: "Zaynab Karimova", text: "Soliham shirinliklari doimo birinchi raqamli tanlovim. Medovikni alohida maqtash kerak, super!", rating: 5, date: "1 hafta oldin" }
];

const socials = [
  { title: "Instagram", handle: "@soliham_shirinliklari", Icon: Icons.Instagram, link: "https://instagram.com/soliham_shirinliklari", gradient: "from-amber-500 via-pink-600 to-purple-700", desc: "Har kungi yangi tortlar va jarayonlar" },
  { title: "YouTube", handle: "@soliham_shirinliklari", Icon: Icons.YouTube, link: "https://youtube.com/@soliham_shirinliklari", gradient: "from-red-600 via-rose-600 to-red-900", desc: "Retseptlar va master-klass videolar" },
  { title: "Telegram", handle: "t.me/soliham_shirinliklari", Icon: Icons.Telegram, link: "https://t.me/soliham_shirinliklari", gradient: "from-sky-400 via-blue-500 to-indigo-700", desc: "Tezkor buyurtma va katalog" },
  { title: "TikTok", handle: "@soliham_shirinliklari", Icon: Icons.TikTok, link: "https://tiktok.com/@soliham_shirinliklari", gradient: "from-slate-900 via-cyan-900 to-pink-700", desc: "Qisqa va qiziqarli shirin videolar" }
];

export default function App() {
  const [page, setPage] = useState("home");
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [liked, setLiked] = useState({});
  const [selectedCake, setSelectedCake] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("Barchasi");

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("solihamUser"))?.name || "";
    } catch {
      return "";
    }
  });

  const auth = (e) => {
    e.preventDefault();
    if (mode === "register") {
      const account = { name, email, password };
      localStorage.setItem("solihamUser", JSON.stringify(account));
      setUser(name);
      setPage("home");
      alert("Ro'yxatdan muvaffaqiyatli o'tdingiz!");
    } else {
      const account = JSON.parse(localStorage.getItem("solihamUser") || "null");
      if (account && account.email === email && account.password === password) {
        setUser(account.name);
        setPage("home");
        alert("Xush kelibsiz, " + account.name + "!");
      } else {
        alert("Email yoki parol noto'g'ri!");
      }
    }
  };

  const logout = () => {
    localStorage.removeItem("solihamUser");
    setUser("");
    setPage("home");
  };

  const toggleLike = (title) => {
    setLiked((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const categories = ["Barchasi", "Bayram", "Shokolad", "Mevali", "Krem", "An'anaviy", "Desert", "Maxsus"];
  const filteredCakes = cakes.filter((cake) => {
    const matchesCat = filter === "Barchasi" || cake.category === filter;
    const matchesSearch = cake.title.toLowerCase().includes(searchQuery.toLowerCase()) || cake.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[#fff9fb] text-slate-800 selection:bg-pink-500 selection:text-white">
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(35px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-16px) rotate(3deg); }
        }
        @keyframes blobMove {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -40px) scale(1.08); }
          66% { transform: translate(-20px, 20px) scale(0.95); }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .animate-fade-up { animation: fadeInUp 0.75s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-float { animation: floatSlow 5s ease-in-out infinite; }
        .animate-blob { animation: blobMove 9s infinite ease-in-out; }
        .btn-shimmer {
          background-size: 200% 100%;
          animation: shimmer 3s linear infinite;
        }
      `}</style>

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-pink-100/80 bg-white/85 backdrop-blur-xl transition-all">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-3 sm:flex-row sm:gap-4 sm:px-5 sm:py-4">
          <button onClick={() => setPage("home")} className="group flex items-center gap-2.5 text-2xl font-black tracking-tight text-slate-900">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-pink-600 to-purple-600 text-white shadow-lg shadow-pink-500/30 transition duration-300 group-hover:rotate-12 group-hover:scale-110">
              <Icons.Cake className="h-6 w-6" />
            </span>
            <span className="bg-gradient-to-r from-pink-600 via-rose-500 to-purple-700 bg-clip-text text-transparent">
              Soliham
            </span>
          </button>

          <nav className="flex w-full flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs font-bold text-slate-600 sm:w-auto sm:gap-5 sm:text-sm">
            <button onClick={() => setPage("home")} className={`transition hover:text-pink-600 ${page === "home" ? "text-pink-600" : ""}`}>
              Bosh sahifa
            </button>
            <button onClick={() => setPage("cakes-page")} className={`transition hover:text-pink-600 ${page === "cakes-page" ? "text-pink-600" : ""}`}>
              Barcha tortlar
            </button>
            <button onClick={() => setPage("gallery")} className={`transition hover:text-pink-600 ${page === "gallery" ? "text-pink-600" : ""}`}>
              Galereya
            </button>
            <button onClick={() => setPage("contact")} className={`transition hover:text-pink-600 ${page === "contact" ? "text-pink-600" : ""}`}>
              Bog'lanish
            </button>

            {user ? (
              <button
                onClick={() => setPage("profile")}
                className="flex max-w-full items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 px-3 py-2 text-white shadow-md shadow-purple-500/25 transition sm:px-5 sm:py-2.5"
              >
                <Icons.User className="h-4 w-4" />
                <span>{user}</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setMode("login");
                  setPage("auth");
                }}
                className="flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-600 to-rose-500 px-4 py-2 text-white shadow-lg shadow-pink-500/30 transition sm:px-6 sm:py-2.5"
              >
                <Icons.User className="h-4 w-4" />
                <span>Kirish</span>
              </button>
            )}
          </nav>
        </div>
      </header>

      {/* RENDER PAGES */}
      {page === "auth" ? (
        <section className="relative flex min-h-[92vh] items-center justify-center overflow-hidden px-4 py-16">
          <video autoPlay muted loop playsInline poster="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1200" className="absolute inset-0 h-full w-full scale-105 object-cover">
            <source src="/videos/cakes.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-br from-pink-950/85 via-purple-950/80 to-slate-950/90" />

          <div className="animate-fade-up relative z-10 w-full max-w-md rounded-[2.5rem] border border-white/25 bg-white/10 p-8 shadow-[0_25px_70px_rgba(0,0,0,0.5)] backdrop-blur-2xl sm:p-10">
            <div className="text-center">
              <div className="animate-float mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-tr from-pink-500 to-purple-600 text-white shadow-2xl shadow-pink-500/40">
                <Icons.Cake className="h-10 w-10" />
              </div>
              <h1 className="mt-5 text-3xl font-black text-white">{mode === "login" ? "Xush kelibsiz!" : "Hisob yaratish"}</h1>
              <p className="mt-2 flex items-center justify-center gap-1.5 text-sm text-pink-200">
                <span>Soliham shirinliklari</span> <Icons.Heart className="h-4 w-4 text-pink-400" filled />
              </p>
            </div>

            <div className="mt-7 grid grid-cols-2 rounded-2xl bg-black/25 p-1.5 backdrop-blur-md">
              <button onClick={() => setMode("login")} className={`rounded-xl py-3 text-sm font-bold transition-all ${mode === "login" ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg" : "text-white/75 hover:text-white"}`}>
                Kirish
              </button>
              <button onClick={() => setMode("register")} className={`rounded-xl py-3 text-sm font-bold transition-all ${mode === "register" ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg" : "text-white/75 hover:text-white"}`}>
                Ro'yxatdan o'tish
              </button>
            </div>

            <form onSubmit={auth} className="mt-6 space-y-4">
              {mode === "register" && (
                <input required minLength={2} value={name} onChange={(e) => setName(e.target.value)} placeholder="Ismingiz" className="w-full rounded-2xl border border-white/20 bg-white/95 p-4 text-slate-800 outline-none transition focus:ring-4 focus:ring-pink-400/50" />
              )}
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email manzilingiz" className="w-full rounded-2xl border border-white/20 bg-white/95 p-4 text-slate-800 outline-none transition focus:ring-4 focus:ring-pink-400/50" />
              <div className="flex items-center rounded-2xl bg-white/95 pr-2 focus-within:ring-4 focus-within:ring-pink-400/50">
                <input required minLength={6} type={show ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Parolingiz" className="w-full rounded-2xl bg-transparent p-4 text-slate-800 outline-none" />
                <button type="button" onClick={() => setShow(!show)} className="rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-pink-600">
                  {show ? <Icons.EyeOff className="h-5 w-5" /> : <Icons.Eye className="h-5 w-5" />}
                </button>
              </div>
              <button className="btn-shimmer flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 py-4 font-black text-white shadow-xl shadow-pink-600/30 transition hover:scale-[1.02]">
                <span>{mode === "login" ? "Kirish" : "Ro'yxatdan o'tish"}</span>
                <Icons.ArrowRight className="h-5 w-5" />
              </button>
            </form>
            <button onClick={() => setPage("home")} className="mt-6 w-full text-center text-sm font-bold text-white/80 transition hover:text-white">
              ← Bosh sahifaga qaytish
            </button>
          </div>
        </section>
      ) : page === "profile" ? (
        <section className="flex min-h-[82vh] items-center justify-center bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100 px-5">
          <div className="animate-fade-up w-full max-w-md rounded-[2.5rem] border border-pink-100 bg-white p-10 text-center shadow-2xl">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-tr from-pink-500 to-purple-600 text-white shadow-xl">
              <Icons.User className="h-12 w-12" />
            </div>
            <h1 className="mt-6 text-3xl font-black text-slate-900">Salom, {user}!</h1>
            <p className="my-4 text-slate-500">Soliham shirinliklari shaxsiy kabinetiga xush kelibsiz.</p>
            <div className="flex justify-center gap-3">
              <button onClick={() => setPage("cakes-page")} className="rounded-full bg-pink-100 px-6 py-3 font-bold text-pink-600 transition hover:bg-pink-200">
                Tortlarni ko'rish
              </button>
              <button onClick={logout} className="rounded-full bg-rose-600 px-6 py-3 font-bold text-white shadow-lg shadow-rose-500/30 transition hover:bg-rose-700">
                Chiqish
              </button>
            </div>
          </div>
        </section>
      ) : page === "cakes-page" ? (
        <section className="mx-auto max-w-7xl px-5 py-16">
          <div className="text-center">
            <h1 className="break-words text-3xl font-black text-slate-900 sm:text-4xl md:text-5xl">Barcha Tortlar Katalogi</h1>
            <p className="mt-3 text-slate-500">Qidiruv va kategoriyalar orqali o'zingizga yoqqanini toping</p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <div className="flex w-full max-w-md items-center rounded-2xl border border-pink-200 bg-white px-4 py-3 shadow-sm">
                <Icons.Search className="h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tort nomini kiriting..."
                  className="w-full bg-transparent pl-3 outline-none text-slate-800"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-2.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`rounded-full px-5 py-2 text-sm font-bold transition-all ${
                    filter === cat ? "bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow" : "bg-white text-slate-600 shadow-sm hover:bg-pink-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCakes.map((cake, i) => (
              <div key={cake.title} className="group flex flex-col justify-between overflow-hidden rounded-[2rem] border border-pink-100 bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div>
                  <div className="relative h-64 overflow-hidden bg-pink-100">
                    <img src={cake.image} alt={cake.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-pink-600 shadow">{cake.badge}</span>
                  </div>
                  <div className="p-6 pb-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-purple-600">{cake.category}</span>
                      <span className="flex items-center gap-1 text-sm font-bold text-amber-500">
                        <Icons.Star className="h-4 w-4" /><span className="text-slate-700">{cake.rating}</span>
                      </span>
                    </div>
                    <h3 className="mt-2 text-2xl font-black text-slate-900">{cake.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-500">{cake.description}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 p-6 pt-4">
                  <div>
                    <p className="text-xs text-slate-400">Narxi</p>
                    <p className="font-extrabold text-slate-800">Kelishiladi</p>
                  </div>
                  <button
                    onClick={() => setSelectedCake(cake)}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-600 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:scale-105"
                  >
                    <Icons.ShoppingBag className="h-4 w-4" />
                    <span>Buyurtma</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : page === "gallery" ? (
        <section className="mx-auto max-w-7xl px-5 py-16">
          <div className="text-center">
            <h1 className="break-words text-3xl font-black text-slate-900 sm:text-4xl md:text-5xl">Foto Galereya</h1>
            <p className="mt-3 text-slate-500">Biz tayyorlagan eng sara tortlar va desertlar kolleksiyasi</p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cakes.map((cake, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-[2rem] shadow-xl h-80">
                <img src={cake.image} alt={cake.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-6 text-white">
                  <h3 className="text-xl font-bold">{cake.title}</h3>
                  <p className="text-sm text-pink-200">{cake.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : page === "contact" ? (
        <section className="mx-auto max-w-5xl px-5 py-16">
          <div className="text-center">
            <h1 className="break-words text-3xl font-black text-slate-900 sm:text-4xl md:text-5xl">Biz bilan bog'laning</h1>
            <p className="mt-3 text-slate-500">Savollaringiz bormi yoki buyurtma bermoqchimisiz? Biz har doim aloqadamiz!</p>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <div className="min-w-0 rounded-[2rem] bg-gradient-to-br from-pink-600 to-purple-700 p-5 text-white shadow-2xl sm:rounded-[2.5rem] sm:p-8">
              <h2 className="text-2xl font-black">Bog'lanish ma'lumotlari</h2>
              <p className="mt-3 text-pink-100 text-sm">Bizga istalgan qulay usulda murojaat qilishingiz mumkin.</p>

              <div className="mt-8 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
                    <Icons.Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs text-pink-200">Telefon raqam</p>
                    <p className="font-bold">+998 90 123 45 67</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
                    <Icons.MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs text-pink-200">Manzil</p>
                    <p className="font-bold">Toshkent shahri, Chilonzor tumani</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
                    <Icons.Telegram className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs text-pink-200">Telegram bot / kanal</p>
                    <p className="font-bold">@soliham_shirinliklari</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="min-w-0 rounded-[2rem] border border-pink-100 bg-white p-5 shadow-xl sm:rounded-[2.5rem] sm:p-8">
              <h2 className="text-2xl font-black text-slate-900">Tezkor xabar yuborish</h2>
              <form onSubmit={(e) => { e.preventDefault(); alert("Xabaringiz yuborildi! Tez orada bog'lanamiz."); }} className="mt-6 space-y-4">
                <input required placeholder="Ismingiz" className="w-full rounded-2xl border border-slate-200 p-4 outline-none focus:ring-4 focus:ring-pink-300" />
                <input required placeholder="Telefon raqamingiz" className="w-full rounded-2xl border border-slate-200 p-4 outline-none focus:ring-4 focus:ring-pink-300" />
                <textarea required rows={4} placeholder="Xabaringiz yoki tort haqida istagingiz..." className="w-full rounded-2xl border border-slate-200 p-4 outline-none focus:ring-4 focus:ring-pink-300" />
                <button className="w-full rounded-2xl bg-gradient-to-r from-pink-600 to-purple-600 py-4 font-black text-white shadow-lg transition hover:scale-[1.02]">
                  Xabar yuborish
                </button>
              </form>
            </div>
          </div>
        </section>
      ) : (
        <>
          {/* HERO */}
          <section className="relative overflow-hidden bg-gradient-to-br from-rose-100 via-pink-50 to-purple-100 px-5 py-20 lg:py-28">
            <div className="animate-blob pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-pink-300/40 blur-3xl" />
            <div className="animate-blob pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-purple-300/40 blur-3xl" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
              <div className="animate-fade-up">
                <span className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/90 px-5 py-2 text-sm font-bold text-pink-600 shadow-sm backdrop-blur">
                  <Icons.Sparkles className="h-4 w-4 text-amber-500" />
                  <span>Shirinliklar olamiga xush kelibsiz</span>
                </span>
                <h1 className="mt-6 break-words text-4xl font-black leading-tight tracking-tight text-slate-900 sm:mt-7 sm:text-5xl md:text-7xl">
                  Eng mazali <span className="bg-gradient-to-r from-pink-600 via-rose-500 to-purple-600 bg-clip-text text-transparent">tortlar bizda!</span>
                </h1>
                <p className="my-7 max-w-lg text-lg leading-relaxed text-slate-600">
                  Tabiiy mahsulotlar, nafis did va cheksiz mehr bilan tayyorlangan tortlar — har bir bayramingizni unutilmas qiladi.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <button onClick={() => setPage("cakes-page")} className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-pink-600 to-purple-600 px-8 py-4 font-bold text-white shadow-xl shadow-pink-500/30 transition hover:scale-105">
                    <Icons.Cake className="h-5 w-5" />
                    <span>Barcha tortlarni ko'rish</span>
                  </button>
                  <a href="https://t.me/soliham_shirinliklari" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 rounded-full border border-pink-200 bg-white px-7 py-4 font-bold text-slate-800 shadow-md transition hover:border-pink-400 hover:text-pink-600">
                    <Icons.Telegram className="h-5 w-5 text-sky-500" />
                    <span>Telegram orqali</span>
                  </a>
                </div>

                <div className="mt-10 grid grid-cols-3 gap-2 border-t border-pink-200/70 pt-6 sm:mt-12 sm:gap-6 sm:pt-8">
                  <div>
                    <p className="text-2xl font-black text-pink-600 sm:text-3xl">500+</p>
                    <p className="text-[10px] font-semibold leading-snug text-slate-500 sm:text-xs">Mamnun mijozlar</p>
                  </div>
                  <div>
                    <p className="text-2xl font-black text-purple-600 sm:text-3xl">100%</p>
                    <p className="text-[10px] font-semibold leading-snug text-slate-500 sm:text-xs">Halol va tabiiy</p>
                  </div>
                  <div>
                    <p className="text-2xl font-black text-rose-600 sm:text-3xl">5.0 ★</p>
                    <p className="text-[10px] font-semibold leading-snug text-slate-500 sm:text-xs">Mijozlar bahosi</p>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="animate-float relative overflow-hidden rounded-[3rem] border-8 border-white shadow-[0_30px_70px_rgba(219,39,119,0.25)]">
                  <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1000" alt="Tort" className="h-96 w-full object-cover md:h-[480px]" />
                </div>
              </div>
            </div>
          </section>

          {/* CAKES PREVIEW */}
          <section id="cakes" className="mx-auto max-w-7xl px-5 py-24">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-100 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-pink-600">
                <Icons.Sparkles className="h-3.5 w-3.5" /> Tanlanganlar
              </span>
              <h2 className="mt-3 text-4xl font-black text-slate-900 md:text-5xl">Ommabop tortlarimiz</h2>
            </div>

            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {cakes.slice(0, 6).map((cake) => (
                <div key={cake.title} className="group flex flex-col justify-between overflow-hidden rounded-[2rem] border border-pink-100 bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
                  <div>
                    <div className="relative h-64 overflow-hidden bg-pink-100">
                      <img src={cake.image} alt={cake.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1 text-xs font-extrabold text-pink-600 shadow">{cake.badge}</span>
                      <button onClick={() => toggleLike(cake.title)} className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-rose-500 shadow-md backdrop-blur transition hover:scale-110">
                        <Icons.Heart className="h-5 w-5" filled={!!liked[cake.title]} />
                      </button>
                    </div>
                    <div className="p-6 pb-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-purple-600">{cake.category}</span>
                        <span className="flex items-center gap-1 text-sm font-bold text-amber-500">
                          <Icons.Star className="h-4 w-4" /><span className="text-slate-700">{cake.rating}</span>
                        </span>
                      </div>
                      <h3 className="mt-2 text-2xl font-black text-slate-900">{cake.title}</h3>
                      <p className="mt-2.5 text-sm text-slate-500">{cake.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-100 p-6 pt-4">
                    <div>
                      <p className="text-xs text-slate-400">Narxi</p>
                      <p className="font-extrabold text-slate-800">Kelishiladi</p>
                    </div>
                    <button onClick={() => setSelectedCake(cake)} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-600 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:scale-105">
                      <Icons.ShoppingBag className="h-4 w-4" />
                      <span>Buyurtma</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <button onClick={() => setPage("cakes-page")} className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-8 py-4 font-bold text-pink-600 transition hover:bg-pink-200">
                <span>Barcha tortlarni ko'rish ({cakes.length} ta)</span>
                <Icons.ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </section>

          {/* NEGA AYNAN SOLIHAM SHIRINLIKLARI? (YANGI BO'LIM) */}
          <section className="bg-gradient-to-b from-purple-50/60 to-pink-50/60 px-5 py-24">
            <div className="mx-auto max-w-7xl">
              <div className="text-center">
                <span className="rounded-full bg-pink-100 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-pink-600">
                  Afzalliklarimiz
                </span>
                <h2 className="mt-3 text-4xl font-black text-slate-900 md:text-5xl">
                  Nega aynan <span className="text-pink-600">Soliham shirinliklari?</span>
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-slate-500">
                  Bizni tanlashingiz uchun eng muhim sabablar
                </p>
              </div>

              <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-[2.5rem] border border-pink-100 bg-white p-8 shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-pink-100 text-pink-600 shadow-inner">
                    <Icons.CheckCircle className="h-8 w-8" />
                  </div>
                  <h3 className="mt-6 text-xl font-black text-slate-900">100% Tabiiy va Halol</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">
                    Faqatgina eng sara sariyog', tabiiy qaymoq va eng yaxshi masalliqlardan foydalanamiz.
                  </p>
                </div>

                <div className="rounded-[2.5rem] border border-purple-100 bg-white p-8 shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-600 shadow-inner">
                    <Icons.Award className="h-8 w-8" />
                  </div>
                  <h3 className="mt-6 text-xl font-black text-slate-900">Nafis Dizayn</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">
                    Har bir tort bayramingiz ko'rkiga ko'rk qo'shadigan professional san'at asaridir.
                  </p>
                </div>

                <div className="rounded-[2.5rem] border border-rose-100 bg-white p-8 shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 shadow-inner">
                    <Icons.Clock className="h-8 w-8" />
                  </div>
                  <h3 className="mt-6 text-xl font-black text-slate-900">Doim Yangi</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">
                    Tortlar oldindan emas, aynan sizning buyurtmangizdan so'ng maxsus tayyorlab beriladi.
                  </p>
                </div>

                <div className="rounded-[2.5rem] border border-amber-100 bg-white p-8 shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 shadow-inner">
                    <Icons.Gift className="h-8 w-8" />
                  </div>
                  <h3 className="mt-6 text-xl font-black text-slate-900">Maxsus Sovg'alar</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">
                    Doimiy va qadrli mijozlarimiz uchun maxsus chegirmalar va yoqimli bonuslarimiz bor.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* REVIEWS */}
          <section className="px-5 py-24">
            <div className="mx-auto max-w-7xl">
              <div className="text-center">
                <h2 className="break-words text-3xl font-black text-slate-900 sm:text-4xl">Mijozlarimiz fikrlari</h2>
                <p className="mt-3 text-slate-500">Biz haqimizda bildirgan iliq so'zlar</p>
              </div>

              <div className="mt-12 grid gap-8 md:grid-cols-3">
                {reviews.map((rev, i) => (
                  <div key={i} className="rounded-[2rem] bg-white p-8 shadow-lg border border-pink-100 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1 text-amber-500 mb-3">
                        {[...Array(rev.rating)].map((_, idx) => (
                          <Icons.Star key={idx} className="h-4 w-4" />
                        ))}
                      </div>
                      <p className="text-slate-600 text-sm leading-relaxed">"{rev.text}"</p>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="font-bold text-slate-900">{rev.name}</span>
                      <span className="text-xs text-slate-400">{rev.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SOCIAL MEDIA */}
          <section id="social" className="relative overflow-hidden bg-slate-950 px-5 py-24 text-white">
            <div className="relative mx-auto max-w-7xl">
              <div className="text-center">
                <h2 className="text-4xl font-black md:text-5xl">Bizni kuzatib boring</h2>
                <p className="mx-auto mt-3 max-w-xl text-slate-400">Ijtimoiy tarmoqlardagi sahifalarimiz</p>
              </div>

              <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {socials.map(({ title, handle, Icon, link, gradient, desc }) => (
                  <a key={title} href={link} target="_blank" rel="noreferrer" className={`group relative overflow-hidden rounded-[2rem] bg-gradient-to-br ${gradient} p-8 shadow-2xl transition-all duration-500 hover:-translate-y-3`}>
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 text-white backdrop-blur-md">
                      <Icon className="h-9 w-9" />
                    </div>
                    <h3 className="mt-6 text-2xl font-black">{title}</h3>
                    <p className="mt-1 text-xs font-semibold text-white/80">{handle}</p>
                    <p className="mt-3 text-sm text-white/90">{desc}</p>
                  </a>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* MODAL */}
      {selectedCake && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="animate-fade-up relative w-full max-w-md overflow-hidden rounded-[2rem] bg-white shadow-2xl">
            <button onClick={() => setSelectedCake(null)} className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow hover:bg-pink-100">
              <Icons.X className="h-5 w-5" />
            </button>
            <img src={selectedCake.image} alt={selectedCake.title} className="h-56 w-full object-cover" />
            <div className="p-7">
              <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-bold text-pink-600">{selectedCake.badge}</span>
              <h3 className="mt-3 text-2xl font-black text-slate-900">{selectedCake.title}</h3>
              <p className="mt-2 text-sm text-slate-500">{selectedCake.description}</p>
              <a
                href={`https://t.me/soliham_shirinliklari?text=${encodeURIComponent(`Assalomu alaykum! Men "${selectedCake.title}" tortiga buyurtma bermoqchi edim.`)}`}
                target="_blank"
                rel="noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-pink-600 to-purple-600 py-4 font-black text-white shadow-lg transition hover:scale-[1.02]"
              >
                <Icons.Telegram className="h-5 w-5" />
                <span>Telegramda buyurtmani tasdiqlash</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-slate-950 px-5 py-12 text-center text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center">
          <div className="flex items-center gap-2 text-2xl font-black text-pink-400">
            <Icons.Cake className="h-7 w-7" />
            <span>Soliham shirinliklari</span>
          </div>
          <p className="mt-3 text-sm text-slate-400">© 2026 Barcha huquqlar himoyalangan. Mehr bilan tayyorlangan.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm font-semibold text-slate-300">
            <button onClick={() => setPage("home")} className="hover:text-pink-400">Bosh sahifa</button>
            <button onClick={() => setPage("cakes-page")} className="hover:text-pink-400">Barcha tortlar</button>
            <button onClick={() => setPage("gallery")} className="hover:text-pink-400">Galereya</button>
            <button onClick={() => setPage("contact")} className="hover:text-pink-400">Bog'lanish</button>
          </div>
        </div>
      </footer>
    </main>
  );
}