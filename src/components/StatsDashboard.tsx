/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TrendingUp, Flame, CheckCircle2, ShieldAlert, Award, FileText } from "lucide-react";
import { DayMenu } from "../types";
import { DISH_DATABASE } from "../data";

interface StatsDashboardProps {
  menuData: DayMenu[];
  ratings?: Record<string, { rating: number; review: string }>;
}

export default function StatsDashboard({ menuData }: StatsDashboardProps) {
  // Filtreleme: Hafta içi yemek günleri
  const weekdays = menuData.filter((d) => !d.isWeekend && d.mainDish !== "-");
  const totalDays = weekdays.length;

  // Ortalama Kalori Hesaplama (Çorba + Ana + Yardımcı + Salata + Meyve)
  const getDishCalories = (name: string): number => {
    return DISH_DATABASE[name]?.calories || 200;
  };

  const totalCalories = weekdays.reduce((sum, day) => {
    return sum +
      (day.soup ? getDishCalories(day.soup) : 0) +
      getDishCalories(day.mainDish) +
      getDishCalories(day.sideDish) +
      getDishCalories(day.saladAppetizer) +
      getDishCalories(day.dessertFruitBeverage);
  }, 0);

  const avgCalories = totalDays > 0 ? Math.round(totalCalories / totalDays) : 750;

  // Hangi yemekler kırmızı veya beyaz et barındırıyor?
  const meatDishes = weekdays.filter(day => {
    const main = day.mainDish.toLowerCase();
    return main.includes("etli") || 
           main.includes("köfte") || 
           main.includes("döner") || 
           main.includes("kebap") || 
           main.includes("rosto") || 
           main.includes("tavuk") || 
           main.includes("ızgara") ||
           main.includes("karnıyarık") ||
           main.includes("mantı");
  });
  const meatCount = meatDishes.length;
  const meatPercent = totalDays > 0 ? Math.round((meatCount / totalDays) * 100) : 73;

  // Kategorileri dinamik sayalım
  let redMeatCount = 0;
  let whiteMeatCount = 0;
  let vegetableCount = 0;
  let pastryCount = 0;

  weekdays.forEach(day => {
    const main = day.mainDish.toLowerCase();
    if (main.includes("tavuk") || main.includes("piliç")) {
      whiteMeatCount++;
    } else if (main.includes("fasülye") || main.includes("fasulye") || main.includes("nohut") || main.includes("kızartma")) {
      vegetableCount++;
    } else if (main.includes("mantı") || main.includes("börek") || main.includes("makarna") || main.includes("pide")) {
      pastryCount++;
    } else {
      redMeatCount++;
    }
  });

  const redMeatPct = totalDays > 0 ? Math.round((redMeatCount / totalDays) * 100) : 45;
  const whiteMeatPct = totalDays > 0 ? Math.round((whiteMeatCount / totalDays) * 100) : 27;
  const vegetablePct = totalDays > 0 ? Math.round((vegetableCount / totalDays) * 100) : 14;
  const pastryPct = totalDays > 0 ? Math.round((pastryCount / totalDays) * 100) : 14;

  return (
    <div className="space-y-8">
      
      {/* Üçlü Detaylı Analiz Kartları */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Kalori Analizi */}
        <div className="p-6 bg-slate-50 border border-slate-200/60 rounded-3xl space-y-2 shadow-xs">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">Günlük Enerji Dengesi</span>
          <div className="flex items-baseline gap-2">
            <h4 className="text-4xl font-extrabold text-slate-900 font-mono">{avgCalories}</h4>
            <span className="text-sm font-semibold text-slate-500">Ort. kcal</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-600">
            <Flame className="w-4 h-4 text-orange-500 fill-orange-500 shrink-0" />
            <span>Masa başı çalışanlar için ideal kalori sınırı.</span>
          </div>
        </div>

        {/* Protein Oranı */}
        <div className="p-6 bg-slate-50 border border-slate-200/60 rounded-3xl space-y-2 shadow-xs">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">Protein / Gıda Tipi</span>
          <div className="flex items-baseline gap-2">
            <h4 className="text-4xl font-extrabold text-slate-900 font-mono">%{meatPercent}</h4>
            <span className="text-sm font-semibold text-slate-500">Et & Protein</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-600">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{totalDays} iş gününün {meatCount} gününde ana yemek protein ağırlıklıdır.</span>
          </div>
        </div>

        {/* Çeşitlilik Skoru */}
        <div className="p-6 bg-slate-50 border border-slate-200/60 rounded-3xl space-y-2 shadow-xs">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">Mevsim Uygunluğu</span>
          <div className="flex items-baseline gap-2">
            <h4 className="text-4xl font-extrabold text-slate-900 font-mono">%95</h4>
            <span className="text-sm font-semibold text-slate-500">Çeşitlilik Skoru</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-600">
            <Award className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>Taze Temmuz sebzeleri ve hafif yaz yemekleri entegredir.</span>
          </div>
        </div>

      </div>

      {/* İki Sütunlu Detaylı Menü Analiz Raporu */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Sol Sütun: Temmuz Menü Dağılımı (Kategori Frekansı) */}
        <div className="p-6 bg-white border border-neutral-100 rounded-3xl space-y-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-600" />
            <h4 className="font-extrabold font-sans text-neutral-900">Aylık Ana Yemek Dağılım Grafiği</h4>
          </div>

          <p className="text-xs text-neutral-500 leading-relaxed">
            Mutfak planlama uzmanları tarafından tasarlanan ana yemek gruplarının {totalDays} iş günü içerisindeki sıklık ve ağırlık oranları:
          </p>

          <div className="space-y-5">
            
            {/* Kırmızı Et */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-neutral-700 flex items-center gap-1.5">🥩 Kırmızı Et Yemekleri (Kebap, Rosto, Izgara)</span>
                <span className="font-mono text-neutral-500">{redMeatCount} Gün (%{redMeatPct})</span>
              </div>
              <div className="h-2 w-full bg-neutral-100 rounded-full overflow-hidden">
                <div style={{ width: `${redMeatPct}%` }} className="h-full bg-red-500 rounded-full" />
              </div>
            </div>

            {/* Beyaz Et */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-neutral-700 flex items-center gap-1.5">🍗 Beyaz Et Yemekleri (Tavuk Döner, Fırında But vb.)</span>
                <span className="font-mono text-neutral-500">{whiteMeatCount} Gün (%{whiteMeatPct})</span>
              </div>
              <div className="h-2 w-full bg-neutral-100 rounded-full overflow-hidden">
                <div style={{ width: `${whiteMeatPct}%` }} className="h-full bg-amber-500 rounded-full" />
              </div>
            </div>

            {/* Sebzeler */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-neutral-700 flex items-center gap-1.5">🥦 Taze Sebze & Bakliyat (Fasulye, Nohut vb.)</span>
                <span className="font-mono text-neutral-500">{vegetableCount} Gün (%{vegetablePct})</span>
              </div>
              <div className="h-2 w-full bg-neutral-100 rounded-full overflow-hidden">
                <div style={{ width: `${vegetablePct}%` }} className="h-full bg-emerald-500 rounded-full" />
              </div>
            </div>

            {/* Rejim/Hamur */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-neutral-700 flex items-center gap-1.5">🥟 Geleneksel Karbonhidrat & Hamur (Mantı, Börek)</span>
                <span className="font-mono text-neutral-500">{pastryCount} Gün (%{pastryPct})</span>
              </div>
              <div className="h-2 w-full bg-neutral-100 rounded-full overflow-hidden">
                <div style={{ width: `${pastryPct}%` }} className="h-full bg-indigo-500 rounded-full" />
              </div>
            </div>

          </div>

          <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 text-[11px] text-amber-800 flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="font-bold">Alerjen ve Glüten Duyarlılığı:</span>
              <p className="leading-relaxed">
                Menüde yer alan hamur işi (mantı, börek vb.) günlerinde glüten hassasiyeti olan çalışanlarımız yardımcı yemek ve zengin salata alternatiflerimizi tercih edebilirler.
              </p>
            </div>
          </div>
        </div>

        {/* Sağ Sütun: Detaylı Diyetisyen ve Yemek Odak Analiz Raporu */}
        <div className="p-6 bg-white border border-neutral-100 rounded-3xl space-y-6">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-600" />
            <h4 className="font-extrabold font-sans text-neutral-900">Kurumsal Beslenme Uzmanı Raporu</h4>
          </div>

          <div className="space-y-4 text-xs text-neutral-600 leading-relaxed">
            
            <div className="space-y-1 pb-3 border-b border-neutral-100">
              <h5 className="font-bold text-neutral-900">1. Lif ve Sindirim Dengesi</h5>
              <p>
                Yaz aylarında sindirimi kolaylaştırmak için salata ve mezelerde (cacık, Havurdağı salatası, Akdeniz yeşillikleri) lif oranı yüksek çiğ sebzeler tercih edilmiştir. Bu, öğleden sonra oluşabilecek iş performansındaki yorgunluğu ve ağırlığı minimalize etmektedir.
              </p>
            </div>

            <div className="space-y-1 pb-3 border-b border-neutral-100">
              <h5 className="font-bold text-neutral-900">2. Karbonhidrat Kalitesi</h5>
              <p>
                Glisemik indeksi yüksek beyaz ekmek yerine menülerimizde yardımcı yemek olarak kepekli bulgur pilavı, arpa şehriyeli pirinç pilavı ve fırınlanmış patates pürelerine ağırlık verilmiştir. Bu sayede kan şekerinin dengeli kalması hedeflenir.
              </p>
            </div>

            <div className="space-y-1">
              <h5 className="font-bold text-neutral-900">3. Mikro Besin ve Vitamin Karşılaması</h5>
              <p>
                Yeşil yapraklı taze sebzeler ve meyveler sayesinde (kavun, karpuz, taze meyve alternatifleri) günlük C vitamini, potasyum ve dehidrasyonu önleyici sıvı elektrolit dengesi maksimum düzeyde desteklenmektedir.
              </p>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
