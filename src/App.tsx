/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Calendar, 
  ListOrdered, 
  BarChart3, 
  Search, 
  Star 
} from "lucide-react";

// Tipler ve Veri setleri
import { DayMenu } from "./types";
import { JUNE_2026_MENU, DISH_DATABASE } from "./data";

// Alt Bileşenler
import CalendarView from "./components/CalendarView";
import WeeklyList from "./components/WeeklyList";
import MealDetailDrawer from "./components/MealDetailDrawer";
import StatsDashboard from "./components/StatsDashboard";

export default function App() {
  // Görünüm sekmesi: calendar, weekly, stats
  const [activeTab, setActiveTab] = useState<"calendar" | "weekly" | "stats">("calendar");
  const [selectedDate, setSelectedDate] = useState<string>("2026-06-01"); // Varsayılan sistem açılış günü: ilk Pazartesi
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showDrawer, setShowDrawer] = useState<boolean>(false);
  const [ratings, setRatings] = useState<Record<string, { rating: number; review: string }>>({});
  
  // Kurşun kalem düzeltmeleri her zaman varsayılan olarak aktif/aktifleşmiş olsun
  const showHandwritten = true;

  // Veritabanı verilerini LocalStorage'dan yükleme
  useEffect(() => {
    const stored = localStorage.getItem("june2026_ratings");
    if (stored) {
      try {
        setRatings(JSON.parse(stored));
      } catch (e) {
        console.error("Yorum verileri yüklenemedi", e);
      }
    }
  }, []);

  // Puanlama kaydetme fonksiyonu
  const handleSaveRating = (date: string, rating: number, review: string) => {
    const updated = {
      ...ratings,
      [date]: { rating, review }
    };
    setRatings(updated);
    localStorage.setItem("june2026_ratings", JSON.stringify(updated));
  };

  // Menüyü oluştur
  const activeMenuData = JUNE_2026_MENU;

  // Arama motoru süzgeci
  const filteredMenuData = activeMenuData.filter((day) => {
    if (day.isWeekend) return true; // Hafta sonları listeden silinmesin, yapı bozulmasın
    
    const query = searchQuery.toLowerCase();
    return (
      day.mainDish.toLowerCase().includes(query) ||
      day.sideDish.toLowerCase().includes(query) ||
      day.saladAppetizer.toLowerCase().includes(query) ||
      day.dessertFruitBeverage.toLowerCase().includes(query)
    );
  });

  // Seçilen günün bilgileri
  const currentSelectedDay = activeMenuData.find((d) => d.date === selectedDate) || null;

  const handleSelectDay = (day: DayMenu) => {
    setSelectedDate(day.date);
    setShowDrawer(true);
  };

  // Bugünün menüsü (Sistem tarihi 2026-06-01'i simüle eder)
  const simulatedTodayDate = "2026-06-01";
  const todayMenu = activeMenuData.find((d) => d.date === simulatedTodayDate);

  const getDishEmoji = (name: string): string => {
    return DISH_DATABASE[name]?.imageEmoji || "🍛";
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans flex flex-col justify-between">
      
      {/* Main Container */}
      <main className="max-w-7xl w-full mx-auto p-4 sm:p-8 space-y-8 flex-1">
        
        {/* Header Hero Branding section */}
        <section className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 pb-6 border-b border-neutral-200">
          <div className="space-y-1">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950 font-sans leading-none">
              Haziran 2026 Yemek Listesi
            </h1>
          </div>
        </section>

        {/* Bugünün Menüsü Widget & Arama Çubuğu Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Sol: Simulated Bugünün Menüsü - June 1st Monday */}
          {todayMenu && (
            <div 
              onClick={() => handleSelectDay(todayMenu)}
              className="lg:col-span-5 bg-neutral-950 text-white p-6 rounded-3xl flex flex-col justify-between shadow-xl cursor-pointer hover:scale-[1.01] transition-all group relative overflow-hidden [background-image:linear-gradient(135deg,#0a0a0a_0%,#171717_100%)] border border-neutral-800"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all" />
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="bg-emerald-500/15 text-emerald-400 text-[10px] font-extrabold px-3 py-1 rounded-full font-mono tracking-widest uppercase mb-1">
                     Bugünkü Menü
                  </span>
                  <span className="text-neutral-400 font-mono text-xs font-semibold">
                    01.06.2026 • Pazartesi
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-neutral-100 group-hover:text-indigo-300 transition-colors flex items-center gap-2">
                    <span className="text-2xl shrink-0">{getDishEmoji(todayMenu.mainDish)}</span>
                    {todayMenu.mainDish}
                  </h3>
                  <div className="text-xs text-neutral-400 flex items-center gap-1.5 flex-wrap">
                    <span>{todayMenu.sideDish}</span>
                    <span className="h-1 w-1 rounded-full bg-neutral-600"></span>
                    <span>{todayMenu.saladAppetizer}</span>
                    <span className="h-1 w-1 rounded-full bg-neutral-600"></span>
                    <span>{todayMenu.dessertFruitBeverage}</span>
                  </div>
                </div>


              </div>

              <div className="mt-6 pt-4 border-t border-neutral-800 flex justify-between items-center">
                <span className="text-xs text-neutral-400 font-medium group-hover:text-neutral-200 transition-colors">
                  Besin değerleri ve tarifi gör →
                </span>
                <span className="text-xs font-bold font-mono text-emerald-400 py-0.5 px-2 bg-emerald-500/10 rounded-md">
                  ~ 745 kcal
                </span>
              </div>
            </div>
          )}

          {/* Sağ: Arama Motoru Panel */}
          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-neutral-200/60 flex flex-col justify-center space-y-4">
            
            <div className="space-y-1">
              <h3 className="font-bold text-neutral-800 text-sm font-sans flex items-center gap-1.5 leading-none">
                <Search className="w-4 h-4 text-indigo-600" /> Yemek Arama
              </h3>
              <p className="text-xs text-neutral-500">
                Menüdeki yemek adını, garnitürü veya tatlıyı girerek hangi gün çıkacağını hemen bulun.
              </p>
            </div>

            {/* Arama Motoru Input */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4" />
              <input
                id="search-input"
                type="text"
                placeholder="Örn: 'Döner', 'Tavuk', 'Kek' veya 'Cacık' aratın, günleri bulun..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs pl-11 pr-4 py-3 border border-neutral-300/80 rounded-2xl bg-neutral-50 focus:outline-hidden focus:border-indigo-500 focus:bg-white transition-all placeholder-neutral-400 text-neutral-800 font-medium"
              />
              {searchQuery.length > 0 && (
                <button
                  id="clear-search-btn"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] bg-neutral-200 text-neutral-600 px-2 py-0.5 rounded-md hover:bg-neutral-300 font-extrabold"
                >
                  TEMİZLE
                </button>
              )}
            </div>

          </div>
        </section>

        {/* Tablı Navigasyon Menüsü */}
        <section className="space-y-6">
          <div className="flex border-b border-neutral-200 gap-1 sm:gap-4 overflow-x-auto scrollbar-none pb-0.5">
            
            {/* Takvim Görünümü Tab */}
            <button
              id="tab-calendar"
              onClick={() => { setActiveTab("calendar"); setSearchQuery(""); }}
              className={`py-3 px-4 text-xs sm:text-sm font-bold border-b-2 font-sans transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                activeTab === "calendar"
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-neutral-500 hover:text-neutral-900"
              }`}
            >
              <Calendar className="w-4 h-4 shrink-0" />
              Takvim Görünümü
            </button>

            {/* Haftalık Liste Tab */}
            <button
              id="tab-weekly"
              onClick={() => { setActiveTab("weekly"); setSearchQuery(""); }}
              className={`py-3 px-4 text-xs sm:text-sm font-bold border-b-2 font-sans transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                activeTab === "weekly"
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-neutral-500 hover:text-neutral-900"
              }`}
            >
              <ListOrdered className="w-4 h-4 shrink-0" />
              Haftalık Liste
            </button>

            {/* Menü Analizi Tab */}
            <button
              id="tab-stats"
              onClick={() => { setActiveTab("stats"); setSearchQuery(""); }}
              className={`py-3 px-4 text-xs sm:text-sm font-bold border-b-2 font-sans transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                activeTab === "stats"
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-neutral-500 hover:text-neutral-900"
              }`}
            >
              <BarChart3 className="w-4 h-4 shrink-0" />
              Menü Analizi
            </button>

          </div>

          {/* Sekme İçerikleri */}
          <div className="bg-white p-4 sm:p-6 rounded-3xl border border-neutral-100 min-h-[400px]">
            {activeTab === "calendar" && (
              <CalendarView
                menuData={filteredMenuData}
                selectedDate={selectedDate}
                onSelectDay={handleSelectDay}
                ratings={ratings}
              />
            )}

            {activeTab === "weekly" && (
              <WeeklyList
                menuData={filteredMenuData}
                selectedDate={selectedDate}
                onSelectDay={handleSelectDay}
                ratings={ratings}
              />
            )}

            {activeTab === "stats" && (
              <StatsDashboard
                menuData={activeMenuData}
                ratings={ratings}
              />
            )}
          </div>
        </section>

      </main>

      {/* Detay Paneli Çekmecesi (Drawer) */}
      <AnimatePresence>
        {showDrawer && currentSelectedDay && (
          <MealDetailDrawer
            day={currentSelectedDay}
            onClose={() => setShowDrawer(false)}
            onSaveRating={handleSaveRating}
            userRating={ratings[selectedDate]?.rating || 0}
            userReview={ratings[selectedDate]?.review || ""}
          />
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-neutral-950 text-neutral-400 py-8 px-6 mt-12 border-t border-neutral-800 text-center">
        <div className="max-w-7xl mx-auto space-y-4 text-xs">
          <div className="flex justify-center items-center gap-2">
            <span className="text-xl">🛎️</span>
            <span className="font-bold text-neutral-100">Haziran 2026 Yemek Hizmetleri</span>
          </div>
          <p className="max-w-md mx-auto leading-relaxed">
            Taze malzemeler ve hijyenik koşullarda günlük üretilen yemek hizmetidir.
          </p>
          <div className="pt-4 border-t border-neutral-800 text-[10px] text-neutral-500 italic flex justify-center items-center gap-4 flex-wrap">
            <span>© 2026 Yemek Paneli</span>
            <span>•</span>
            <span>Geliştirme Kanalı</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
