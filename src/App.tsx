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
  Search 
} from "lucide-react";

// Tipler ve Veri setleri
import { DayMenu } from "./types";
import { JULY_2026_MENU, DISH_DATABASE } from "./data";

// Alt Bileşenler
import CalendarView from "./components/CalendarView";
import WeeklyList from "./components/WeeklyList";
import MealDetailDrawer from "./components/MealDetailDrawer";
import StatsDashboard from "./components/StatsDashboard";

export default function App() {
  // Görünüm sekmesi: calendar, weekly, stats
  const [activeTab, setActiveTab] = useState<"calendar" | "weekly" | "stats">("calendar");
  const [selectedDate, setSelectedDate] = useState<string>("2026-07-01"); // Varsayılan sistem açılış günü: Temmuz'un ilk günü
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showDrawer, setShowDrawer] = useState<boolean>(false);
  const [ratings, setRatings] = useState<Record<string, { rating: number; review: string }>>({});
  
  // Veritabanı verilerini LocalStorage'dan yükleme
  useEffect(() => {
    const stored = localStorage.getItem("july2026_ratings");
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
    localStorage.setItem("july2026_ratings", JSON.stringify(updated));
  };

  // Menüyü oluştur
  const activeMenuData = JULY_2026_MENU;

  // Arama motoru süzgeci (Çorbaları da kapsar)
  const filteredMenuData = activeMenuData.filter((day) => {
    if (day.isWeekend) return true; // Hafta sonları listeden silinmesin, yapı bozulmasın
    
    const query = searchQuery.toLowerCase();
    return (
      (day.soup && day.soup.toLowerCase().includes(query)) ||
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

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans flex flex-col justify-between">
      
      {/* Main Container */}
      <main className="max-w-7xl w-full mx-auto p-4 sm:p-8 space-y-8 flex-1">
        
        {/* Header Hero Branding section */}
        <section className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 pb-6 border-b border-neutral-200">
          <div className="space-y-1">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950 font-sans leading-none">
              Temmuz 2026 Yemek Listesi
            </h1>
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Yemek, çorba veya tatlı ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400"
            />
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
            <span className="font-bold text-neutral-100">Temmuz 2026 Yemek Hizmetleri</span>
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
