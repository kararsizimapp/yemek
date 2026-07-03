/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { Utensils, Star, CalendarDays, ExternalLink, Moon } from "lucide-react";
import { DayMenu } from "../types";
import { DISH_DATABASE } from "../data";

interface WeeklyListProps {
  menuData: DayMenu[];
  selectedDate: string;
  onSelectDay: (day: DayMenu) => void;
  ratings: Record<string, { rating: number; review: string }>;
}

export default function WeeklyList({
  menuData,
  selectedDate,
  onSelectDay,
  ratings
}: WeeklyListProps) {
  const [activeWeek, setActiveWeek] = useState<number>(0); // 0 = Hepsi, 1 = Hafta 1, 2 = Hafta 2 ...

  const getDishEmoji = (name: string): string => {
    return DISH_DATABASE[name]?.imageEmoji || "🍽️";
  };

  const getDishCalories = (name: string): number => {
    return DISH_DATABASE[name]?.calories || 200;
  };

  // Haftayı hesapla (Güzel ve mantıklı gruplama)
  const getWeekNumber = (dateStr: string): number => {
    const day = parseInt(dateStr.split('-')[2], 10);
    if (day <= 7) return 1;
    if (day <= 14) return 2;
    if (day <= 21) return 3;
    if (day <= 28) return 4;
    return 5;
  };

  // Seçilen haftanın verisini filtrele
  const filteredMenu = activeWeek === 0 
    ? menuData 
    : menuData.filter(day => getWeekNumber(day.date) === activeWeek);

  const weeks = [
    { label: "Tüm Temmuz", value: 0 },
    { label: "1. Hafta (01-07 Tem)", value: 1 },
    { label: "2. Hafta (08-14 Tem)", value: 2 },
    { label: "3. Hafta (15-21 Tem)", value: 3 },
    { label: "4. Hafta (22-28 Tem)", value: 4 },
    { label: "5. Hafta (29-31 Tem)", value: 5 }
  ];

  return (
    <div className="space-y-6">
      {/* Week Selector Chips */}
      <div className="flex flex-wrap gap-2 pb-2">
        {weeks.map((week) => (
          <button
            key={week.value}
            id={`week-tab-${week.value}`}
            onClick={() => setActiveWeek(week.value)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeWeek === week.value
                ? "bg-indigo-600 text-white shadow-lg"
                : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            {week.label}
          </button>
        ))}
      </div>

      {/* Row List header titles (Desktop only) */}
      <div className="hidden lg:grid grid-cols-12 gap-4 px-6 text-xs font-bold text-slate-500 uppercase font-mono tracking-wider border-b border-slate-100 pb-3">
        <div className="col-span-2">Tarih / Gün</div>
        <div className="col-span-3">Ana Yemek</div>
        <div className="col-span-2">Yardımcı Yemek</div>
        <div className="col-span-2">Salata & Meze</div>
        <div className="col-span-2">Tatlı / Meyve / İçecek</div>
        <div className="col-span-1 text-right">Değerlendirme</div>
      </div>

      {/* Stack of Day Cards */}
      <div className="space-y-4">
        {filteredMenu.map((day) => {
          const isSelected = day.date === selectedDate;
          const userDayRate = ratings[day.date]?.rating || 0;

          // Toplam günlük kalori
          const totalDayCals = (day.isWeekend || day.date === "2026-07-15") ? 0 :
            (day.soup ? getDishCalories(day.soup) : 0) +
            getDishCalories(day.mainDish) +
            getDishCalories(day.sideDish) +
            getDishCalories(day.saladAppetizer) +
            getDishCalories(day.dessertFruitBeverage);

          if (day.isWeekend || day.date === "2026-07-15") {
            const isHoliday = day.date === "2026-07-15";
            return (
              <div
                key={day.date}
                className={`p-4 sm:p-5 rounded-2xl flex items-center justify-between transition-all ${
                  isHoliday 
                    ? "bg-amber-500/[0.03] border-amber-100 text-amber-800" 
                    : "bg-rose-500/[0.03] border-rose-100 text-rose-800"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 sm:p-3 rounded-xl ${isHoliday ? "bg-amber-100 text-amber-700" : "bg-rose-100 text-rose-700"}`}>
                    <CalendarDays className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold">{day.date.split('-').reverse().join('.')} {day.dayName}</h5>
                    <p className={`text-xs font-medium ${isHoliday ? "text-amber-600" : "text-rose-600"}`}>
                      {isHoliday 
                        ? "15 Temmuz Demokrasi ve Milli Birlik Günü Resmi Tatili nedeniyle servis kapalıdır." 
                        : "Hafta sonu tatili nedeniyle servis kapalıdır."}
                    </p>
                  </div>
                </div>
                <div className={`text-sm font-bold px-3 py-1 rounded-full flex items-center gap-1.5 font-mono ${
                  isHoliday ? "bg-amber-100/60 text-amber-700" : "bg-rose-100/60 text-rose-700"
                }`}>
                  <Moon className="w-3.5 h-3.5" /> {isHoliday ? "RESMİ TATİL" : "KAPALI"}
                </div>
              </div>
            );
          }

          return (
            <motion.div
              layout
              key={day.date}
              onClick={() => onSelectDay(day)}
              className={`p-4 sm:p-6 rounded-2xl border transition-all cursor-pointer group flex flex-col lg:grid lg:grid-cols-12 gap-4 items-start lg:items-center ${
                isSelected
                  ? "bg-indigo-50/80 border-indigo-600 dark:border-indigo-500 shadow-md ring-1 ring-indigo-500/20"
                  : "bg-white border-slate-100 hover:border-slate-300 hover:shadow-sm"
              }`}
            >
              {/* Tarih Kolonu (1) */}
              <div className="lg:col-span-2 flex items-center gap-3 w-full lg:w-auto">
                <div className={`p-2 rounded-xl text-center w-12 shrink-0 ${
                  isSelected ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-800 group-hover:bg-slate-200"
                }`}>
                  <span className="block text-xs font-mono leading-none">{day.date.split('-')[2]}</span>
                  <span className="block text-[8px] font-bold uppercase mt-1">Tem</span>
                </div>
                <div>
                  <h5 className={`text-sm font-bold tracking-tight ${isSelected ? "text-indigo-950" : "text-slate-800"}`}>
                    {day.dayName}
                  </h5>
                  <span className="text-[10px] font-mono text-slate-500">
                    Toplam: {totalDayCals} kcal
                  </span>
                </div>
              </div>

              {/* Ana Yemek Kolonu (2) */}
              <div className="lg:col-span-3 w-full min-w-0">
                <span className="lg:hidden text-[9px] font-bold text-slate-400 block uppercase mb-1">Ana Yemek</span>
                <div className="flex items-center gap-2">
                  <span className="text-xl sm:text-2xl shrink-0 p-1 rounded-md bg-neutral-100 border border-neutral-200">
                    {getDishEmoji(day.mainDish)}
                  </span>
                  <div className="min-w-0">
                    {day.soup && (
                      <span className="text-[10px] font-bold text-indigo-600 block leading-none mb-0.5">
                        🥣 {day.soup}
                      </span>
                    )}
                    <h6 className="text-sm font-bold text-slate-800 truncate group-hover:text-indigo-900">
                      {day.mainDish}
                    </h6>
                    <span className="text-[10px] font-mono font-medium text-slate-500 block">
                      {getDishCalories(day.mainDish) + (day.soup ? getDishCalories(day.soup) : 0)} kcal • {DISH_DATABASE[day.mainDish]?.category === 'main' ? 'Et/Sebze' : 'Zengin Protein'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Yardımcı Yemek Kolonu (3) */}
              <div className="lg:col-span-2 w-full min-w-0">
                <span className="lg:hidden text-[9px] font-bold text-slate-400 block uppercase mb-1">Yardımcı Yemek</span>
                <div className="flex items-center gap-2">
                  <span className="text-lg shrink-0 w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center">
                    {getDishEmoji(day.sideDish)}
                  </span>
                  <div className="truncate">
                    <h6 className="text-xs font-semibold text-slate-700 truncate">{day.sideDish}</h6>
                    <span className="text-[9px] font-mono text-slate-400">{getDishCalories(day.sideDish)} kcal</span>
                  </div>
                </div>
              </div>

              {/* Salata & Meze Kolonu (4) */}
              <div className="lg:col-span-2 w-full min-w-0">
                <span className="lg:hidden text-[9px] font-bold text-slate-400 block uppercase mb-1">Salata & Meze</span>
                <div className="flex items-center gap-2">
                  <span className="text-lg shrink-0 w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center">
                    {getDishEmoji(day.saladAppetizer)}
                  </span>
                  <div className="truncate">
                    <h6 className="text-xs font-semibold text-slate-700 truncate">{day.saladAppetizer}</h6>
                    <span className="text-[9px] font-mono text-slate-400">{getDishCalories(day.saladAppetizer)} kcal</span>
                  </div>
                </div>
              </div>

              {/* Tatlı / Meyve / İçecek Kolonu (5) */}
              <div className="lg:col-span-2 w-full min-w-0">
                <span className="lg:hidden text-[9px] font-bold text-slate-400 block uppercase mb-1">Tatlı / Meyve</span>
                <div className="flex items-center gap-2">
                  <span className="text-lg shrink-0 w-8 h-8 rounded-full bg-indigo-500/10 border border-indigo-200/40 text-indigo-700 flex items-center justify-center">
                    {getDishEmoji(day.dessertFruitBeverage)}
                  </span>
                  <div className="truncate">
                    <h6 className="text-xs font-bold text-slate-800 truncate">{day.dessertFruitBeverage}</h6>
                    <span className="text-[9px] font-mono text-slate-400">{getDishCalories(day.dessertFruitBeverage)} kcal</span>
                  </div>
                </div>
              </div>

              {/* Puan / Değerlendirme Kolonu (6) */}
              <div className="lg:col-span-1 border-t border-slate-100 lg:border-t-0 pt-3 lg:pt-0 w-full lg:w-auto flex items-center justify-between lg:justify-end">
                <span className="lg:hidden text-[9px] font-bold text-slate-400 block uppercase">Puanınız</span>
                {userDayRate > 0 ? (
                  <div className="flex items-center gap-1 bg-amber-500/10 text-amber-800 px-2.5 py-1 rounded-full font-bold font-sans text-xs shrink-0">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" /> {userDayRate}
                  </div>
                ) : (
                  <span className="text-[10px] text-slate-400 font-semibold group-hover:text-indigo-600 transition-colors flex items-center gap-1">
                    Puan Ver <ExternalLink className="w-2.5 h-2.5" />
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
