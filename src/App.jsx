
import React, { useState } from "react";

const products = [
  {
    id: 1,
    name: "Premium shokolad tort",
    category: "Tortlar",
    price: "180 000",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900",
    tag: "Bestseller",
    desc: "Mazali shokolad va yumshoq krem uyg'unligi."
  },
  {
    id: 2,
    name: "Qulupnayli tort",
    category: "Tortlar",
    price: "160 000",
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=900",
    tag: "Mashhur",
    desc: "Yangi qulupnay va nozik krem bilan."
  },
  {
    id: 3,
    name: "Kremli desert",
    category: "Desertlar",
    price: "45 000",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900",
    tag: "Yangi",
    desc: "Har bir luqmada ajoyib ta'm."
  },
  {
    id: 4,
    name: "Medovik",
    category: "Tortlar",
    price: "150 000",
    image:
      "https://images.unsplash.com/photo-1602351447937-745cb720612f?w=900",
    tag: "Top",
    desc: "An'anaviy asal ta'mli yumshoq tort."
  },
  {
    id: 5,
    name: "Bayram torti",
    category: "Maxsus",
    price: "250 000",
    image:
      "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=900",
    tag: "Premium",
    desc: "Eng unutilmas kunlaringiz uchun."
  },
  {
    id: 6,
    name: "Mevali desert",
    category: "Desertlar",
    price: "55 000",
    image:
      "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=900",
    tag: "Fresh",
    desc: "Mevalar bilan tayyorlangan mazali desert."
  }
];

const categories = ["Barchasi", "Tortlar", "Desertlar", "Maxsus"];

function App() {
  const [activeCategory, setActiveCategory] = useState("Barchasi");
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredProducts =
    activeCategory === "Barchasi"
      ? products
      : products.filter(
          (product) => product.category === activeCategory
        );

  const orderLink = (product) =>
    `https://t.me/USERNAME?text=${encodeURIComponent(
      `Assalomu alaykum! ${product.name} buyurtma qilmoqchiman.`
    )}`;

  return (
    <div className="min-h-screen bg-[#fffaf3] text-[#38251f] overflow-hidden">

      <style>{`
        html {
          scroll-behavior: smooth;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-18px); }
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(35px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes shine {
          from { background-position: -200% center; }
          to { background-position: 200% center; }
        }

        @keyframes pulseSoft {
          0%, 100% { box-shadow: 0 0 0 0 #d99a6230; }
          50% { box-shadow: 0 0 0 15px #d99a6200; }
        }

        .float {
          animation: float 5s ease-in-out infinite;
        }

        .fade-up {
          animation: fadeUp 1s ease both;
        }

        .delay-1 { animation-delay: .2s; }
        .delay-2 { animation-delay: .4s; }
        .delay-3 { animation-delay: .6s; }

        .gold-text {
          background: linear-gradient(
            90deg, #9b633a, #e8bb81, #9b633a
          );
          background-size: 200% auto;
          color: transparent;
          background-clip: text;
          animation: shine 5s linear infinite;
        }

        .cake-card {
          transition: all .4s cubic-bezier(.2,.8,.2,1);
        }

        .cake-card:hover {
          transform: translateY(-12px);
          box-shadow: 0 25px 55px #744b291b;
        }

        .cake-card img {
          transition: transform .7s ease;
        }

        .cake-card:hover img {
          transform: scale(1.09);
        }

        .menu-link {
          position: relative;
        }

        .menu-link::after {
          content: "";
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: #bd8051;
          transition: width .3s;
        }

        .menu-link:hover::after {
          width: 100%;
        }

        .soft-shadow {
          box-shadow: 0 20px 70px #8d60401a;
        }

        .order-pulse {
          animation: pulseSoft 2.5s infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-[#fffaf3]/90 backdrop-blur-xl border-b border-[#e9d8c5]">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <a href="#home" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#603c2d] text-[#f8d9ac] flex items-center justify-center text-2xl">
              ♡
            </div>
            <div>
              <h1 className="text-xl font-black tracking-wide">
                SOLIHAM
              </h1>
              <p className="text-[10px] tracking-[4px] text-[#a47b5d]">
                SHIRINLIKLARI
              </p>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-9 text-sm font-semibold">
            <a href="#home" className="menu-link">Bosh sahifa</a>
            <a href="#about" className="menu-link">Biz haqimizda</a>
            <a href="#products" className="menu-link">Shirinliklar</a>
            <a href="#gallery" className="menu-link">Galereya</a>
            <a href="#contact" className="menu-link">Aloqa</a>
          </div>

          <a
            href="#products"
            className="hidden md:block bg-[#603c2d] text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-[#8d5d43] transition"
          >
            Buyurtma berish ↗
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-3xl"
            aria-label="Menyuni ochish"
          >
            {menuOpen ? "×" : "☰"}
          </button>

        </nav>

        {menuOpen && (
          <div className="md:hidden bg-[#fffaf3] px-7 pb-6 flex flex-col gap-5 font-semibold">
            {[
              ["Bosh sahifa", "#home"],
              ["Biz haqimizda", "#about"],
              ["Shirinliklar", "#products"],
              ["Galereya", "#gallery"],
              ["Aloqa", "#contact"]
            ].map(([name, link]) => (
              <a key={link} href={link} onClick={() => setMenuOpen(false)}>
                {name}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative min-h-[720px] flex items-center"
      >
        <div className="absolute top-10 right-0 w-96 h-96 rounded-full bg-[#e9c9a5]/30 blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#d5a47d]/20 blur-[100px]" />

        <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-14 items-center relative z-10">

          <div className="fade-up">

            <div className="inline-flex items-center gap-2 rounded-full bg-[#f1e3d3] px-5 py-3 text-sm text-[#98623d] font-bold">
              ✨ <span>Zarbdordagi shirin lahzalar</span>
            </div>

            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.12] mt-8">
              Har bir lahza
              <br />
              <span className="gold-text italic">
                shirin bo'lsin.
              </span>
            </h2>

            <p className="text-[#88766b] text-lg leading-8 mt-7 max-w-lg">
              Soliham Shirinliklari bilan hayotingizning
              eng go'zal kunlarini yanada mazali qiling.
              Mehr bilan tayyorlangan shirinliklar olami!
            </p>

            <div className="flex flex-wrap gap-4 mt-9">

              <a
                href="#products"
                className="bg-[#603c2d] text-white px-8 py-4 rounded-full font-bold hover:bg-[#956247] hover:-translate-y-1 transition shadow-lg"
              >
                Shirinliklarni ko'rish →
              </a>

              <a
                href="#about"
                className="border border-[#b58a6b] px-8 py-4 rounded-full font-bold hover:bg-[#f2e3d4] transition"
              >
                Biz haqimizda
              </a>

            </div>

            <div className="flex items-center gap-5 mt-12">
              <div className="text-3xl">🍰</div>
              <div>
                <p className="font-black text-lg">Mehr bilan tayyorlangan</p>
                <p className="text-sm text-[#9a8271]">Har bir shirinlikda alohida e'tibor</p>
              </div>
            </div>

          </div>

          <div className="relative fade-up delay-2">

            <div className="absolute inset-5 bg-[#d7a87f]/30 blur-3xl rounded-full" />

            <div className="relative rounded-[45%_45%_25%_25%] overflow-hidden border-[10px] border-white soft-shadow float">
              <img
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1100"
                alt="Soliham shirinliklari tort"
                className="w-full h-[500px] object-cover"
              />
            </div>

            <div className="absolute top-12 -left-5 md:-left-12 bg-white p-5 rounded-2xl shadow-xl">
              <p className="text-2xl">🎂</p>
              <p className="font-black mt-2">Maxsus tortlar</p>
              <p className="text-xs text-[#9b806b]">Siz uchun tayyorlanadi</p>
            </div>

            <div className="absolute bottom-10 -right-2 md:-right-8 bg-[#603c2d] text-white p-5 rounded-2xl shadow-xl">
              <p className="text-2xl">♡</p>
              <p className="font-bold mt-1">Shirin lahzalar</p>
              <p className="text-xs text-[#e9cbb0]">Har kuni siz bilan</p>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-[#603c2d] text-white py-9 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">

          {[
            ["🎂", "Maxsus tortlar"],
            ["🍓", "Mazali desertlar"],
            ["🎁", "Bayram uchun"],
            ["♡", "Mehr bilan"]
          ].map(([icon, title]) => (
            <div key={title} className="text-center">
              <div className="text-3xl">{icon}</div>
              <p className="font-bold mt-2">{title}</p>
            </div>
          ))}

        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1000"
              alt="Mazali pishiriqlar"
              className="w-full h-[430px] object-cover rounded-[35px] soft-shadow"
            />
            <div className="absolute -bottom-7 -right-3 md:-right-7 bg-[#f0dfce] p-6 rounded-2xl">
              <p className="text-4xl">🌷</p>
              <p className="font-black mt-2">Sweet moments</p>
            </div>
          </div>

          <div>
            <p className="text-[#b37b52] font-black tracking-[4px] text-sm">
              BIZ HAQIMIZDA
            </p>

            <h2 className="text-4xl md:text-5xl font-black mt-5 leading-tight">
              Shirinliklarimizda
              <span className="gold-text"> mehr bor.</span>
            </h2>

            <p className="text-[#8e7a6c] leading-8 mt-7">
              Soliham Shirinliklari — shirinliklarni sevuvchilar
              uchun yaratilgan go'zal maskan. Bizning maqsadimiz
              har bir bayram, uchrashuv va quvonchli kuningizga
              o'zgacha ta'm ulashish.
            </p>

            <p className="text-[#8e7a6c] leading-8 mt-4">
              Har bir mahsulotimiz chiroyli ko'rinishi va
              yoqimli ta'mi bilan sizga unutilmas taassurot
              qoldirish uchun tayyorlanadi.
            </p>

            <a
              href="#contact"
              className="inline-block mt-8 bg-[#603c2d] text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition"
            >
              Biz bilan bog'lanish ↗
            </a>
          </div>

        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="bg-[#f5ecdf] py-24 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-[#b37b52] font-black tracking-[4px] text-sm">
              BIZNING MAHSULOTLAR
            </p>

            <h2 className="text-4xl md:text-6xl font-black mt-5">
              Shirinliklar <span className="gold-text">olami.</span>
            </h2>

            <p className="text-[#907d6d] mt-5">
              O'zingiz yoqtirgan shirinlikni tanlang!
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full font-bold text-sm transition ${
                  activeCategory === category
                    ? "bg-[#603c2d] text-white shadow-lg"
                    : "bg-white text-[#765b48] hover:bg-[#ead8c4]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="cake-card bg-white rounded-[25px] overflow-hidden shadow-sm"
              >

                <div className="relative overflow-hidden h-64">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />

                  <span className="absolute top-5 left-5 bg-white/95 text-[#98623d] text-xs font-black px-4 py-2 rounded-full">
                    ✨ {product.tag}
                  </span>
                </div>

                <div className="p-7">
                  <p className="text-xs tracking-widest text-[#b58b6d] font-bold">
                    {product.category.toUpperCase()}
                  </p>

                  <h3 className="text-xl font-black mt-3">
                    {product.name}
                  </h3>

                  <p className="text-[#9a8777] text-sm leading-6 mt-3">
                    {product.desc}
                  </p>

                  <div className="flex justify-between items-center gap-3 mt-7">
                    <div>
                      <p className="text-xs text-[#9a8777]">Narxi</p>
                      <p className="text-xl font-black text-[#603c2d]">
                        {product.price}
                        <span className="text-xs ml-1">so'm</span>
                      </p>
                    </div>

                    <a
                      href={orderLink(product)}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-[#603c2d] text-white px-5 py-3 rounded-full text-sm font-bold hover:bg-[#a16e4e] transition"
                    >
                      Buyurtma ↗
                    </a>
                  </div>

                </div>
              </article>
            ))}

          </div>

          <p className="text-center text-sm text-[#947c69] mt-10">
            * Mahsulot rasmlari va narxlari namunaviy. Haqiqiy assortimentga almashtiring.
          </p>

        </div>
      </section>

      {/* SPECIAL BANNER */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto bg-[#603c2d] rounded-[35px] overflow-hidden relative">

          <div className="absolute top-0 right-0 w-80 h-80 bg-[#d5a47d]/20 blur-[100px]" />

          <div className="relative z-10 grid md:grid-cols-2 items-center">

            <div className="p-9 md:p-16 text-white">
              <p className="text-[#edc99f] tracking-[4px] text-xs font-black">
                SPECIAL MOMENTS
              </p>

              <h2 className="text-4xl md:text-5xl font-black leading-tight mt-6">
                Bayramingizni
                <br />
                yanada <span className="text-[#e8bc8c]">shirin</span>
                <br />
                qiling!
              </h2>

              <p className="text-[#e2cbb8] leading-7 mt-6">
                Tug'ilgan kun, to'y va boshqa quvonchli
                kunlaringiz uchun maxsus tortlar.
              </p>

              <a
                href="#contact"
                className="inline-block mt-8 bg-[#f0d2af] text-[#603c2d] px-8 py-4 rounded-full font-black hover:scale-105 transition"
              >
                Buyurtma berish ↗
              </a>
            </div>

            <div className="h-[350px] md:h-[450px]">
              <img
                src="https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=1000"
                alt="Bayram torti"
                className="w-full h-full object-cover"
              />
            </div>

          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="py-20 px-6 bg-[#f5ecdf]">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">
            <p className="text-[#b37b52] font-black tracking-[4px] text-sm">
              SWEET GALLERY
            </p>
            <h2 className="text-4xl md:text-5xl font-black mt-4">
              Bizning <span className="gold-text">galereya.</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

            {[
              "photo-1565958011703-44f9829ba187",
              "photo-1578985545062-69928b1d9587",
              "photo-1488477181946-6428a0291777",
              "photo-1535141192574-5d4897c12636"
            ].map((photo, index) => (
              <div
                key={photo}
                className={`overflow-hidden rounded-3xl group ${
                  index === 1 || index === 2
                    ? "md:mt-12"
                    : ""
                }`}
              >
                <img
                  src={`https://images.unsplash.com/${photo}?w=700`}
                  alt="Shirinliklar galereyasi"
                  className="w-full h-64 md:h-80 object-cover group-hover:scale-110 transition duration-700"
                />
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6">

        <div className="max-w-5xl mx-auto text-center">

          <p className="text-[#b37b52] font-black tracking-[4px] text-sm">
            GET IN TOUCH
          </p>

          <h2 className="text-4xl md:text-6xl font-black mt-5">
            Biz bilan <span className="gold-text">bog'laning.</span>
          </h2>

          <p className="text-[#907d6d] mt-6 leading-7 max-w-xl mx-auto">
            Siz uchun eng mazali shirinliklarni tayyorlashdan
            mamnunmiz. Buyurtma va savollaringiz uchun bog'laning.
          </p>

          <div className="grid sm:grid-cols-2 gap-5 mt-12 text-left">

            <div className="bg-white border border-[#eadbca] p-7 rounded-3xl soft-shadow">
              <span className="text-3xl">📍</span>
              <h3 className="font-black text-xl mt-4">Manzilimiz</h3>
              <p className="text-[#907d6d] mt-2">Zarbdor tumani, O'zbekiston</p>
            </div>

            <div className="bg-white border border-[#eadbca] p-7 rounded-3xl soft-shadow">
              <span className="text-3xl">💬</span>
              <h3 className="font-black text-xl mt-4">Telegram</h3>
              <p className="text-[#907d6d] mt-2">Buyurtmalar va savollar uchun</p>
              <a
                href="https://t.me/USERNAME"
                target="_blank"
                rel="noreferrer"
                className="inline-block text-[#a16e4e] font-bold mt-3"
              >
                Telegramga o'tish ↗
              </a>
            </div>

          </div>

          <a
            href="https://t.me/USERNAME"
            target="_blank"
            rel="noreferrer"
            className="order-pulse inline-block mt-10 bg-[#603c2d] text-white px-10 py-5 rounded-full font-black hover:bg-[#956247] transition"
          >
            ♡ Hozir buyurtma berish
          </a>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#38251f] text-white px-6 py-12">

        <div className="max-w-7xl mx-auto">

          <div className="grid md:grid-cols-3 gap-10">

            <div>
              <h2 className="text-3xl font-black">
                SOLIHAM<span className="text-[#e7bd8e]">.</span>
              </h2>
              <p className="text-[#c9b4a2] text-xs tracking-[4px] mt-2">
                SHIRINLIKLARI
              </p>
              <p className="text-[#bca99b] text-sm leading-7 mt-5 max-w-xs">
                Har bir shirinlikda mehr, har bir lahzada baxt.
              </p>
            </div>

            <div>
              <h3 className="font-black text-lg">Tezkor havolalar</h3>
              <div className="flex flex-col gap-3 mt-5 text-[#c9b4a2] text-sm">
                <a href="#home" className="hover:text-white">Bosh sahifa</a>
                <a href="#about" className="hover:text-white">Biz haqimizda</a>
                <a href="#products" className="hover:text-white">Shirinliklar</a>
                <a href="#contact" className="hover:text-white">Aloqa</a>
              </div>
            </div>

            <div>
              <h3 className="font-black text-lg">Bizni kuzating</h3>
              <p className="text-[#c9b4a2] text-sm mt-5">
                Eng mazali yangiliklardan xabardor bo'ling.
              </p>
              <a
                href="https://t.me/USERNAME"
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-5 border border-[#92725e] px-6 py-3 rounded-full hover:bg-white/10 transition"
              >
                Telegram ↗
              </a>
            </div>

          </div>

          <div className="border-t border-white/10 mt-12 pt-7 text-center text-xs text-[#a99586]">
            © 2026 Soliham Shirinliklari. Barcha huquqlar himoyalangan.
          </div>

        </div>
      </footer>

    </div>
  );
}

export default App;
