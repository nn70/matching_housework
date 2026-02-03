import { useState } from 'react';
import BookingForm from './components/BookingForm';
import TaskerForm from './components/TaskerForm';
import ReviewForm from './components/ReviewForm';
import ReviewsSection from './components/ReviewsSection';
import AdminDashboard from './components/AdminDashboard';
import ClientDashboard from './components/ClientDashboard';
import TaskerDashboard from './components/TaskerDashboard';

function App() {
  const [lang, setLang] = useState('en');
  const [page, setPage] = useState('landing'); // 'landing', 'tasker', 'booking', 'review', 'admin', 'client', 'tasker_dashboard'

  const content = {
    en: {
      headline: "Vancouver's #1 Neighborhood Help Platform",
      subhead: "Connect with local neighbors to keep your home clean and safe. Real-time booking, transparent pricing.",
      book: "Book a Service",
      start_booking: "Start Booking Now",
      booking_desc: "Ready to get started? Tell us what you need.",
      earn: "Earn Money - Become a Tasker",
      snow: "Winter Snow Removal",
      lawn: "Summer Lawn Care",
      clean: "Home Cleaning",
      snowDesc: "Urgent driveway clearing, salting, and sidewalk safety.",
      lawnDesc: "Mowing, edging, and seasonal garden cleanup.",
      cleanDesc: "Deep cleaning, organizing, and daily chores.",
      comparison: "Price Comparison",
      trad: "Traditional Companies",
      us: "VanTasker",
      exp: "Expensive / Slow / English Only",
      aff: "Affordable / Fast / Bilingual",
      join: "Join Now",
      earn_desc: "Have a lawnmower or snow shovel? Turn your free time into cash.",
      // Pass
      pass_title: "Say Goodbye to Winter Anxiety!",
      pass_sub: "No more panic when the storm hits. Secure your priority snow clearing service for the entire season.",
      pass_std: "Standard Pass",
      pass_gold: "Priority Gold Pass",
      pass_cta: "Secure My Season Pass",
      season: "Season",
      std_f1: "1-2 Car Driveway + Sidewalk",
      std_f2: "Triggered at 5cm+ snow",
      std_f3: "Service within 24 hours",
      gold_f1: "Full Area (Backyard/Patio) + Salting",
      gold_f2: "Priority Dispatch (Done before morning)",
      gold_f3: "Dedicated Tasker Support",
      ben_1_t: "Priority Dispatch",
      ben_1_d: "Jump the queue during heavy storms.",
      ben_2_t: "Dedicated Neighbor",
      ben_2_d: "Same tasker knows your property best.",
      ben_3_t: "Price Lock",
      ben_3_d: "No surge pricing during blizzards.",
      // Advantages
      adv_title: "Why Choose VanTasker?",
      adv_1_t: "Bilingual Support",
      adv_1_d: "Seamless booking for you and your family with our full English and Traditional Chinese support.",
      adv_2_t: "Seasonal Plans",
      adv_2_d: "Exclusive 'Winter Snow Pass' and 'Summer Lawn Pass'. Secure your peace of mind.",
      weather_sync: "Vancouver Weather Sync",
      adv_3_t: "Local & Verified",
      adv_3_d: "We connect you with verified neighbors nearby. Photo-verified equipment for your safety.",
      adv_4_t: "Transparent Pricing",
      adv_4_d: "Say goodbye to high platform fees. Get fair, direct pricing from local providers.",
      badge_local: "Vancouver Local",
      badge_id: "Verified ID",
      badge_bi: "Bilingual Service"
    },
    zh: {
      headline: "溫哥華首選鄰里互助平台",
      subhead: "連接當地鄰居，保持家園清潔安全。即時預約，價格透明。",
      book: "預約服務",
      start_booking: "立即開始預約",
      booking_desc: "準備好了嗎？告訴我們您的需求。",
      earn: "成為幫手 - 賺取收入",
      snow: "冬季除雪",
      lawn: "夏季草坪護理",
      clean: "居家清潔",
      snowDesc: "緊急車道清理、撒鹽和人行道安全。",
      lawnDesc: "剪草、修邊和季節性花園清理。",
      cleanDesc: "深度清潔、整理和日常家務。",
      comparison: "價格比較",
      trad: "傳統公司",
      us: "VanTasker",
      exp: "昂貴 / 緩慢 / 僅限英語",
      aff: "實惠 / 快速 / 雙語支持",
      join: "立即加入",
      earn_desc: "有剪草機或雪鏟嗎？把空閒時間變成現金。",
      // Pass
      pass_title: "告別寒冬焦慮！",
      pass_sub: "暴風雪來襲不再恐慌。確保整個冬季的優先除雪服務。",
      pass_std: "標準包季",
      pass_gold: "尊榮優先包季",
      pass_cta: "鎖定我的包季服務",
      season: "季",
      std_f1: "單/雙人車道 + 門口人行道",
      std_f2: "積雪 > 5cm 自動出動",
      std_f3: "24小時內完成服務",
      gold_f1: "全區域 (含後院/露台) + 灑鹽防滑",
      gold_f2: "優先派單 (確保清晨前完成)",
      gold_f3: "專屬幫手優先服務",
      ben_1_t: "優先排單",
      ben_1_d: "暴風雪期間優先處理。",
      ben_2_t: "固定鄰居服務",
      ben_2_d: "熟悉地形，服務更貼心。",
      ben_3_t: "價格鎖定",
      ben_3_d: "避免大雪天臨時加價。",
      // Advantages
      adv_title: "為什麼選擇 VanTasker？",
      adv_1_t: "中英雙語支援",
      adv_1_d: "為您和家人提供無縫預約體驗，完全在地化的中英文支援服務。",
      adv_2_t: "季節性包季",
      adv_2_d: "獨家「冬季雪季通」與「夏季草坪通」。鎖定價格，享受優先服務。",
      weather_sync: "溫哥華天氣同步",
      adv_3_t: "在地認證幫手",
      adv_3_d: "連接您附近的認證鄰居。設備照片驗證與背景調查，確保您的安全。",
      adv_4_t: "透明公平定價",
      adv_4_d: "告別昂貴的平台費與報價。獲得值得信賴的在地服務商提供的公平直購價。",
      badge_local: "溫哥華在地",
      badge_id: "身分驗證",
      badge_bi: "雙語服務"
    }
  };

  const t = content[lang];

  return (
    <div className="min-h-screen font-sans text-gray-800 bg-gray-50 flex flex-col">
      {/* Navbar */}
      <nav className="bg-van-navy text-white p-4 shadow-md sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center">
          <button onClick={() => setPage('landing')} className="text-2xl font-bold tracking-tighter hover:opacity-90 transition">
            VanTasker <span className="text-van-orange">.</span>
          </button>
          <div className="flex gap-2 sm:gap-4 items-center">
            {page === 'landing' && (
              <>
                <button onClick={() => setPage('booking')} className="hidden md:block text-sm font-bold hover:text-van-orange transition">
                  {t.book}
                </button>
                <button onClick={() => setPage('tasker')} className="hidden md:block text-sm font-bold hover:text-van-orange transition">
                  {t.earn}
                </button>
              </>
            )}
            <button
              onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
              className="border border-white px-3 py-1 rounded hover:bg-white hover:text-van-navy transition font-medium text-xs sm:text-sm"
            >
              {lang === 'en' ? '中文' : 'English'}
            </button>
            <select
              onChange={(e) => setPage(e.target.value)}
              value={page}
              className="bg-van-orange text-white border-none text-xs sm:text-sm font-bold px-2 py-1 rounded cursor-pointer hover:bg-red-600 transition"
              title="Demo Role Switcher"
            >
              <option value="landing">Home</option>
              <option value="admin">Admin Demo</option>
              <option value="client">Client Demo</option>
              <option value="tasker_dashboard">Tasker Demo</option>
            </select>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {page === 'landing' ? (
          <>
            {/* Hero Section */}
            <header className="relative bg-van-navy text-white">
              <div className="absolute inset-0 overflow-hidden">
                <img src="/hero.png" alt="Snow Shoveling in Vancouver" className="w-full h-full object-cover opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-r from-van-navy/60 to-transparent"></div>
              </div>

              <div className="container mx-auto px-6 py-24 relative z-10 flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 space-y-6">
                  <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-shadow">{t.headline}</h2>
                  <p className="text-lg md:text-xl text-gray-200">{t.subhead}</p>
                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <button onClick={() => setPage('booking')} className="px-8 py-3 bg-van-orange text-white font-bold rounded-lg hover:bg-red-600 transition shadow-lg text-center">
                      {t.book}
                    </button>
                    <button onClick={() => setPage('tasker')} className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-van-navy transition text-center">
                      {t.earn}
                    </button>
                  </div>
                </div>
              </div>
            </header>

            {/* Services Section */}
            <section className="py-16 container mx-auto px-6">
              <div className="grid md:grid-cols-3 gap-8">
                {/* Service 1 */}
                <div className="bg-white p-8 rounded-xl shadow-lg border-b-4 border-blue-500 hover:-translate-y-2 transition duration-300">
                  <div className="text-4xl mb-4">❄️</div>
                  <h3 className="text-2xl font-bold mb-2 text-van-navy">{t.snow}</h3>
                  <p className="text-gray-600">{t.snowDesc}</p>
                </div>
                {/* Service 2 */}
                <div className="bg-white p-8 rounded-xl shadow-lg border-b-4 border-green-500 hover:-translate-y-2 transition duration-300">
                  <div className="text-4xl mb-4">🌱</div>
                  <h3 className="text-2xl font-bold mb-2 text-van-navy">{t.lawn}</h3>
                  <p className="text-gray-600">{t.lawnDesc}</p>
                </div>
                {/* Service 3 */}
                <div className="bg-white p-8 rounded-xl shadow-lg border-b-4 border-purple-500 hover:-translate-y-2 transition duration-300">
                  <div className="text-4xl mb-4">🧹</div>
                  <h3 className="text-2xl font-bold mb-2 text-van-navy">{t.clean}</h3>
                  <p className="text-gray-600">{t.cleanDesc}</p>
                </div>
              </div>
            </section>

            {/* Winter Snow Pass Section */}
            <section className="py-16 bg-gradient-to-br from-blue-900 to-van-navy text-white">
              <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                  <span className="bg-van-orange text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wide">Winter Special</span>
                  <h2 className="text-3xl md:text-4xl font-extrabold mt-4 mb-4">{t.pass_title}</h2>
                  <p className="text-xl text-blue-100 max-w-2xl mx-auto">{t.pass_sub}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                  {/* Standard Pass */}
                  <div className="bg-white text-gray-800 rounded-2xl p-8 shadow-2xl relative overflow-hidden flex flex-col">
                    <h3 className="text-2xl font-bold text-van-navy mb-2">{t.pass_std}</h3>
                    <div className="text-4xl font-extrabold text-gray-900 mb-6">$199 <span className="text-lg text-gray-500 font-normal">/ {t.season}</span></div>
                    <ul className="space-y-4 mb-8 flex-1">
                      <li className="flex items-start"><span className="text-green-500 mr-2">✔</span> {t.std_f1}</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">✔</span> {t.std_f2}</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">✔</span> {t.std_f3}</li>
                    </ul>
                    <button className="w-full py-3 border-2 border-van-navy text-van-navy font-bold rounded-lg hover:bg-blue-50 transition">
                      {t.pass_cta}
                    </button>
                  </div>

                  {/* Priority Gold Pass */}
                  <div className="bg-gradient-to-br from-yellow-100 to-white text-gray-800 rounded-2xl p-8 shadow-2xl relative overflow-hidden border-4 border-yellow-400 flex flex-col transform md:-translate-y-4">
                    <div className="absolute top-0 right-0 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-bl-lg uppercase">Best Value</div>
                    <h3 className="text-2xl font-bold text-yellow-700 mb-2">{t.pass_gold}</h3>
                    <div className="text-4xl font-extrabold text-gray-900 mb-6">$299 <span className="text-lg text-gray-500 font-normal">/ {t.season}</span></div>
                    <ul className="space-y-4 mb-8 flex-1">
                      <li className="flex items-start"><span className="text-yellow-600 mr-2">★</span> <span className="font-bold">{t.gold_f1}</span></li>
                      <li className="flex items-start"><span className="text-yellow-600 mr-2">★</span> {t.gold_f2}</li>
                      <li className="flex items-start"><span className="text-yellow-600 mr-2">★</span> {t.gold_f3}</li>
                    </ul>
                    <button className="w-full py-3 bg-van-orange text-white font-bold rounded-lg hover:bg-red-600 shadow-lg transition">
                      {t.pass_cta}
                    </button>
                  </div>
                </div>

                <div className="mt-12 grid md:grid-cols-3 gap-6 text-center text-blue-100 max-w-5xl mx-auto">
                  <div>
                    <div className="text-3xl mb-2">🚀</div>
                    <h4 className="font-bold text-white mb-1">{t.ben_1_t}</h4>
                    <p className="text-sm">{t.ben_1_d}</p>
                  </div>
                  <div>
                    <div className="text-3xl mb-2">🤝</div>
                    <h4 className="font-bold text-white mb-1">{t.ben_2_t}</h4>
                    <p className="text-sm">{t.ben_2_d}</p>
                  </div>
                  <div>
                    <div className="text-3xl mb-2">🔒</div>
                    <h4 className="font-bold text-white mb-1">{t.ben_3_t}</h4>
                    <p className="text-sm">{t.ben_3_d}</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Reviews Section */}
            <ReviewsSection lang={lang} />

            {/* Booking Section CTA */}
            <section id="book" className="py-20 bg-blue-50">
              <div className="container mx-auto px-6 flex flex-col items-center text-center">
                <h2 className="text-3xl font-bold text-van-navy mb-4">{t.book}</h2>
                <p className="text-xl text-gray-600 mb-8 max-w-2xl">{t.booking_desc}</p>
                <button
                  onClick={() => setPage('booking')}
                  className="px-10 py-4 bg-van-navy text-white text-xl font-bold rounded-full hover:bg-van-orange transition shadow-xl transform hover:scale-105"
                >
                  {t.start_booking} ➔
                </button>
              </div>
            </section>

            {/* Our Advantages Section */}
            <section className="py-20 container mx-auto px-6">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-van-navy leading-tight">{t.adv_title}</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                {/* Feature 1 */}
                <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition border border-gray-100">
                  <div className="text-5xl mb-4">🈶</div>
                  <h3 className="text-xl font-bold mb-3 text-gray-800">{t.adv_1_t}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{t.adv_1_d}</p>
                </div>

                {/* Feature 2 */}
                <div className="text-center p-6 bg-blue-50 rounded-xl shadow-lg hover:shadow-xl transition border border-blue-100 relative overflow-hidden">
                  <div className="text-5xl mb-4">🗓️</div>
                  <h3 className="text-xl font-bold mb-3 text-van-navy">{t.adv_2_t}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm mb-2">{t.adv_2_d}</p>
                  <div className="inline-flex items-center bg-white px-3 py-1 rounded-full shadow-sm border border-blue-200 mt-2">
                    <span className="mr-1">☁️</span> <span className="text-xs font-bold text-blue-600">{t.weather_sync}</span>
                  </div>
                </div>

                {/* Feature 3 */}
                <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition border border-gray-100">
                  <div className="text-5xl mb-4">🛡️</div>
                  <h3 className="text-xl font-bold mb-3 text-gray-800">{t.adv_3_t}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{t.adv_3_d}</p>
                </div>

                {/* Feature 4 */}
                <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition border border-gray-100">
                  <div className="text-5xl mb-4">🏷️</div>
                  <h3 className="text-xl font-bold mb-3 text-gray-800">{t.adv_4_t}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{t.adv_4_d}</p>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap justify-center gap-6 md:gap-12 opacity-80 grayscale hover:grayscale-0 transition duration-500">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🏔️</span> <span className="font-bold text-gray-600">{t.badge_local}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🆔</span> <span className="font-bold text-gray-600">{t.badge_id}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">💬</span> <span className="font-bold text-gray-600">{t.badge_bi}</span>
                </div>
              </div>
            </section>

            {/* Tasker Registration CTA */}
            <section id="register" className="py-20 bg-van-orange text-white text-center">
              <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold mb-4">{t.earn}</h2>
                <p className="text-xl mb-8 opacity-90">{t.earn_desc}</p>
                <button
                  onClick={() => setPage('tasker')}
                  className="bg-white text-van-orange px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 shadow-xl transition transform hover:scale-105"
                >
                  {t.join}
                </button>
              </div>
            </section>
          </>
        ) : page === 'review' ? (
          <div className="py-10 bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4">
              <ReviewForm lang={lang} />
            </div>
          </div>
        ) : page === 'booking' ? (
          <div className="py-10 bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4">
              <BookingForm lang={lang} />
            </div>
          </div>
        ) : page === 'admin' ? (
          <AdminDashboard lang={lang} />
        ) : page === 'client' ? (
          <ClientDashboard lang={lang} />
        ) : page === 'tasker_dashboard' ? (
          <TaskerDashboard lang={lang} />
        ) : (
          <div className="py-10 bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4">
              <TaskerForm lang={lang} />
            </div>
          </div>
        )}
      </main>

      <footer className="bg-gray-900 text-gray-400 py-8 text-center mt-auto">
        <p>&copy; 2024 VanTasker. All rights reserved.</p>
        <div className="mt-4 space-x-4">
          <button onClick={() => setPage('review')} className="text-xs hover:text-white underline">
            {lang === 'en' ? 'Rate a Service' : '評價服務'}
          </button>
          <span className="text-gray-700">|</span>
          <button onClick={() => setPage('admin')} className="text-xs hover:text-white underline">
            Admin
          </button>
        </div>
      </footer>
    </div>
  );
}

export default App;
