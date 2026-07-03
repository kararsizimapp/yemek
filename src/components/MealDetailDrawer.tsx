/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { X, Flame, Scale } from "lucide-react";
import { DayMenu, DishDetails } from "../types";
import { DISH_DATABASE } from "../data";

interface MealDetailDrawerProps {
  day: DayMenu | null;
  onClose: () => void;
  onSaveRating?: (date: string, rating: number, review: string) => void;
  userRating?: number;
  userReview?: string;
}

export default function MealDetailDrawer({
  day,
  onClose
}: MealDetailDrawerProps) {
  if (!day) return null;

  // Hafta sonu kontrolü
  if (day.isWeekend) {
    return (
      <div className="fixed inset-0 bg-neutral-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4" onClick={onClose}>
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="w-full max-w-md bg-white rounded-3xl text-neutral-900 flex flex-col p-6 shadow-2xl overflow-y-auto relative border border-neutral-100"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            id="close-weekend-modal"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-neutral-100 text-neutral-400 hover:text-neutral-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col justify-center items-center text-center p-8 space-y-3">
            <div className="text-5xl">💤</div>
            <span className="text-xs font-mono text-emerald-600 tracking-wider">HAFTA SONU</span>
            <h3 className="text-xl font-bold font-sans">
              {day.date.split('-').reverse().join('.')} {day.dayName}
            </h3>
            <h4 className="text-sm font-semibold text-neutral-500">Catering Hizmeti Yoktur</h4>
            <p className="text-xs text-neutral-400 max-w-xs leading-relaxed">
              Hafta sonları yemek salonumuz kapalıdır. Pazartesi günü lezzetli menülerimizle tekrar birlikteyiz!
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  // Find dish detail from DB or mock a general one
  const getDish = (name: string): DishDetails => {
    return DISH_DATABASE[name] || {
      id: name.toLowerCase().replace(/\s+/g, '-'),
      name,
      category: "main",
      calories: 250,
      protein: 12,
      carbs: 20,
      fat: 10,
      ingredients: ["Baharatlar", "Salça", "Soğan", "Tuz"],
      description: "Günlük taze hazırlanan geleneksel lezzet.",
      imageEmoji: "🍲"
    };
  };

  const dishes = [];
  if (day.soup) {
    dishes.push({ type: "Çorba", data: getDish(day.soup), color: "from-purple-500/10 to-purple-500/5 border-purple-500/10" });
  }
  dishes.push(
    { type: "Ana Yemek", data: getDish(day.mainDish), color: "from-amber-500/10 to-amber-500/5 border-amber-500/10" },
    { type: "Yardımcı Yemek", data: getDish(day.sideDish), color: "from-blue-500/10 to-blue-500/5 border-blue-500/10" },
    { type: "Salata / Meze", data: getDish(day.saladAppetizer), color: "from-emerald-500/10 to-emerald-500/5 border-emerald-500/10" },
    { type: "Tatlı / İçecek", data: getDish(day.dessertFruitBeverage), color: "from-rose-500/10 to-rose-500/5 border-rose-500/10" }
  );

  // Toplam besin değerleri
  const totalCalories = dishes.reduce((sum, d) => sum + d.data.calories, 0);
  const totalProtein = dishes.reduce((sum, d) => sum + d.data.protein, 0);
  const totalCarbs = dishes.reduce((sum, d) => sum + d.data.carbs, 0);
  const totalFat = dishes.reduce((sum, d) => sum + d.data.fat, 0);

  const pKcal = totalProtein * 4;
  const cKcal = totalCarbs * 4;
  const fKcal = totalFat * 9;
  const sumKcal = Math.max(1, pKcal + cKcal + fKcal);

  const pctProtein = Math.round((pKcal / sumKcal) * 100);
  const pctCarbs = Math.round((cKcal / sumKcal) * 100);
  const pctFat = Math.round((fKcal / sumKcal) * 100);

  return (
    <div className="fixed inset-0 bg-neutral-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4" onClick={onClose}>
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.15 }}
        className="w-full max-w-lg bg-white text-neutral-900 rounded-3xl flex flex-col shadow-2xl overflow-hidden border border-neutral-100 max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-neutral-50 border-b border-neutral-100 flex justify-between items-start">
          <div>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold font-sans bg-indigo-50 text-indigo-700">
              {day.dayName} Menüsü
            </span>
            <h3 className="text-2xl font-bold tracking-tight text-neutral-950 mt-2 font-sans">
              {day.date.split('-').reverse().join('.')}
            </h3>
          </div>
          <button
            id="close-modal"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-neutral-200 text-neutral-400 hover:text-neutral-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Yemek Detay Kartları */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold text-neutral-400 uppercase tracking-widest font-mono">Günün Menü Detayları</h4>
            <div className="grid grid-cols-1 gap-3">
              {dishes.map((dish, idx) => (
                <div key={idx} className={`p-4 rounded-2xl border bg-gradient-to-br ${dish.color} transition-all`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-widest">{dish.type}</span>
                      <h5 className="text-base font-bold text-neutral-900 mt-0.5 flex items-center gap-1.5">
                        <span className="text-xl shrink-0">{dish.data.imageEmoji}</span>
                        {dish.data.name}
                      </h5>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-neutral-500 bg-white/85 px-2 py-0.5 rounded-md border border-neutral-100">
                      {dish.data.calories} kcal
                    </span>
                  </div>
                  <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed font-sans">
                    {dish.data.description}
                  </p>
                  
                  {/* İçindekiler Hapları */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {dish.data.ingredients.slice(0, 5).map((ing, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-white/70 text-neutral-500 border border-neutral-150">
                        {ing}
                      </span>
                    ))}
                    {dish.data.ingredients.length > 5 && (
                      <span className="text-[10px] font-mono text-neutral-400 pt-0.5 pl-0.5">
                        +{dish.data.ingredients.length - 5} daha
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Toplam Besin Analizi */}
          <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-150 space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="text-xs font-bold text-neutral-950 font-sans flex items-center gap-2 uppercase tracking-wide">
                <Scale className="w-4 h-4 text-indigo-600" /> Toplam Besin İçeriği
              </h4>
              <div className="flex items-center gap-1.5 font-mono text-xs text-neutral-700 bg-white border border-neutral-200 px-2.5 py-1 rounded-md shadow-sm">
                <Flame className="w-3.5 h-3.5 text-orange-500 shrink-0 fill-orange-500" />
                <strong>{totalCalories}</strong> kcal
              </div>
            </div>

            {/* Protein / Carb / Fat Split Progress bar */}
            <div className="space-y-3">
              <div className="h-3 rounded-full overflow-hidden flex text-[9px] font-bold text-white text-center">
                <div style={{ width: `${pctProtein}%` }} className="bg-amber-500 flex items-center justify-center" title="Protein">
                  {pctProtein > 10 ? `%${pctProtein}` : ''}
                </div>
                <div style={{ width: `${pctCarbs}%` }} className="bg-blue-500 flex items-center justify-center" title="Karbonhidrat">
                  {pctCarbs > 10 ? `%${pctCarbs}` : ''}
                </div>
                <div style={{ width: `${pctFat}%` }} className="bg-rose-500 flex items-center justify-center" title="Yağ">
                  {pctFat > 10 ? `%${pctFat}` : ''}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="flex flex-col items-center p-2 rounded-xl bg-amber-50/40">
                  <span className="text-[10px] text-amber-800 font-bold uppercase tracking-wider">Protein</span>
                  <span className="font-mono font-bold mt-0.5 text-amber-950">{totalProtein}g</span>
                </div>
                <div className="flex flex-col items-center p-2 rounded-xl bg-blue-50/40">
                  <span className="text-[10px] text-blue-800 font-bold uppercase tracking-wider">Karbonhidrat</span>
                  <span className="font-mono font-bold mt-0.5 text-blue-950">{totalCarbs}g</span>
                </div>
                <div className="flex flex-col items-center p-2 rounded-xl bg-rose-50/40">
                  <span className="text-[10px] text-rose-800 font-bold uppercase tracking-wider">Yağ</span>
                  <span className="font-mono font-bold mt-0.5 text-rose-950">{totalFat}g</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
