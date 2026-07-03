/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Star, Calendar } from "lucide-react";
import { DayMenu } from "../types";
import { DISH_DATABASE } from "../data";

interface CalendarViewProps {
  menuData: DayMenu[];
  selectedDate: string;
  onSelectDay: (day: DayMenu) => void;
  ratings: Record<string, { rating: number; review: string }>;
}

const WEEKDAYS = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];

export default function CalendarView({
  menuData,
  selectedDate,
  onSelectDay,
  ratings
}: CalendarViewProps) {
  const getDishEmoji = (name: string): string => {
    return DISH_DATABASE[name]?.imageEmoji || "🍛";
  };

  // Find how many days to pad at the start of the month
  const firstDayName = menuData[0]?.dayName || "Pazartesi";
  const paddingDaysCount = WEEKDAYS.indexOf(firstDayName);

  return (
    <div className="space-y-6">
      {/* Calendar Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200/60 text-slate-700">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-indigo-600" />
          <h4 className="text-sm font-semibold text-slate-800">Temmuz 2026 Ayı Yemek Takvimi</h4>
        </div>
      </div>

      {/* Weekday Labels Grid */}
      <div className="grid grid-cols-7 gap-1 sm:gap-3 text-center text-xs font-bold text-slate-500 font-mono tracking-wider">
        {WEEKDAYS.map((wd) => (
          <div key={wd} className="py-2 bg-slate-100 rounded-lg">
            <span className="hidden md:inline">{wd}</span>
            <span className="md:hidden">{wd.slice(0, 3)}</span>
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1 sm:gap-3">
        {/* Padding Cells at the start of the month */}
        {Array.from({ length: paddingDaysCount }).map((_, idx) => (
          <div
            key={`pad-${idx}`}
            className="min-h-[75px] sm:min-h-[110px] bg-slate-50/20 border border-transparent rounded-2xl"
          />
        ))}

        {menuData.map((day) => {
          const dateObj = new Date(day.date);
          const dayNum = dateObj.getDate();
          const isSelected = day.date === selectedDate;
          const userDayRate = ratings[day.date]?.rating || 0;
          const isHoliday = day.date === "2026-07-15";
          const isOffDay = day.isWeekend || isHoliday;

          // Hücre Arka Planı Stil tespiti
          let cellStyle = "bg-white border-slate-200 text-slate-800 hover:border-indigo-300 hover:shadow-md cursor-pointer";
          if (day.isWeekend) {
            cellStyle = "bg-rose-500/[0.04] border-rose-200 text-rose-800 hover:bg-rose-500/[0.08] cursor-pointer";
          } else if (isHoliday) {
            cellStyle = "bg-amber-500/[0.04] border-amber-200 text-amber-800 hover:bg-amber-500/[0.08] cursor-pointer";
          } else if (day.isHandwrittenCorrection) {
            cellStyle = "bg-amber-500/[0.012] border-amber-200/80 text-slate-900 border-2 border-dashed hover:border-amber-400 hover:shadow-md cursor-pointer";
          }

          if (isSelected) {
            cellStyle = day.isWeekend
              ? "bg-rose-100/90 border-rose-400 text-rose-950 scale-[1.02] shadow-md ring-2 ring-rose-400/30"
              : isHoliday
              ? "bg-amber-100/90 border-amber-400 text-amber-950 scale-[1.02] shadow-md ring-2 ring-amber-400/30 cursor-pointer"
              : "bg-indigo-50 border-indigo-600 dark:border-indigo-500 text-indigo-950 scale-[1.02] shadow-lg ring-2 ring-indigo-500/30 cursor-pointer";
          }

          return (
            <motion.div
              key={day.date}
              id={`calendar-day-${dayNum}`}
              whileHover={{ y: -2 }}
              onClick={() => onSelectDay(day)}
              className={`min-h-[75px] sm:min-h-[110px] p-2 sm:p-3 rounded-2xl border flex flex-col justify-between transition-all duration-300 relative overflow-hidden group ${cellStyle}`}
            >
              {/* Gün No ve İşaretler */}
              <div className="flex justify-between items-start">
                <span className={`text-[13px] sm:text-base font-bold font-mono ${
                  isSelected ? "text-indigo-900" : day.isWeekend ? "text-rose-700" : isHoliday ? "text-amber-700" : "text-slate-800"
                }`}>
                  {dayNum}
                </span>

                <div className="flex gap-1">
                  {/* Puan Yıldızı */}
                  {userDayRate > 0 && (
                    <div className="flex items-center text-amber-500">
                      <Star className="w-3 nav-star fill-amber-400 text-amber-500" />
                      <span className="text-[9px] font-bold font-mono pl-0.5 hidden sm:inline">{userDayRate}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Hafta içi / sonu merkez içeriği */}
              {isOffDay ? (
                <div className="text-center py-2 flex flex-col items-center justify-center">
                  <span className="text-lg sm:text-2xl opacity-60 filter grayscale group-hover:grayscale-0 transition-all">
                    {isHoliday ? "🏛️" : "💤"}
                  </span>
                  <span className={`text-[8px] sm:text-[10px] font-bold uppercase tracking-widest mt-1 block ${
                    isHoliday ? "text-amber-700" : "text-rose-700"
                  }`}>
                    {isHoliday ? "Tatil" : "Tatil"}
                  </span>
                </div>
              ) : (
                <div className="mt-1 flex-1 flex flex-col justify-end text-left min-w-0">
                  {/* Yemek Emoji ve İsmi */}
                  <div className="flex flex-col min-w-0">
                    {day.soup && (
                      <span className="text-[8px] sm:text-[9px] font-semibold text-indigo-600 truncate leading-none mb-0.5">
                        🥣 {day.soup}
                      </span>
                    )}
                    <div className="flex items-center gap-1 text-[11px] sm:text-[13px] font-bold text-slate-800 leading-tight group-hover:text-indigo-950 truncate">
                      <span className="text-sm shrink-0">{getDishEmoji(day.mainDish)}</span>
                      <span className="truncate hidden sm:inline">{day.mainDish}</span>
                    </div>
                  </div>

                  {/* İkinci Yemek (Pilav/Börek) Küçük Gösterim */}
                  <div className="text-[9px] text-slate-500 font-medium truncate mt-0.5 hidden sm:block">
                    {day.sideDish}
                  </div>

                  {/* Tatlı Gösterim */}
                  <div className="text-[9px] text-indigo-800 bg-indigo-500/10 font-bold px-1 py-0.2 rounded-sm truncate w-fit max-w-full mt-1.5 hidden md:block">
                     {day.dessertFruitBeverage}
                  </div>
                </div>
              )}

              {/* Seçili Günü Belirten Alt Çizgi */}
              {isSelected && (
                <motion.div
                  layoutId="selectedDayBar"
                  className={`absolute bottom-0 left-0 right-0 h-1 ${
                    day.isWeekend ? "bg-rose-500" : isHoliday ? "bg-amber-500" : "bg-indigo-600"
                  }`}
                />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
