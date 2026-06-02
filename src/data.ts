/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DishDetails, DayMenu } from './types';

// Genişletilmiş Türk Yemekleri Kütüphanesi
export const DISH_DATABASE: Record<string, DishDetails> = {
  // ANA YEMEKLER
  "Taze Fasulye": {
    id: "taze-fasulye",
    name: "Taze Fasulye",
    category: "main",
    calories: 180,
    protein: 4,
    carbs: 16,
    fat: 12,
    ingredients: ["Taze yeşil fasulye", "Soğan", "Domates", "Zeytinyağı", "Sarımsak", "Tuz"],
    description: "Zeytinyağı ile yavaş pişen, hafif ve lif zengini taze yeşil fasulye yemeği.",
    imageEmoji: "🥗"
  },
  "Orman Kebabı": {
    id: "orman-kebabi",
    name: "Orman Kebabı",
    category: "main",
    calories: 360,
    protein: 26,
    carbs: 12,
    fat: 24,
    ingredients: ["Kuşbaşı dana eti", "Patates", "Havuç", "Bezelye", "Arpa soğan", "Kekik", "Tereyağı"],
    description: "Lokum gibi pişmiş dana eti ile taze sebzelerin aromatik buluşması.",
    imageEmoji: "🍲"
  },
  "Biber Dolması": {
    id: "biber-dolmasi",
    name: "Biber Dolması",
    category: "main",
    calories: 280,
    protein: 10,
    carbs: 32,
    fat: 14,
    ingredients: ["Dolmalık biber", "Kıyma", "Pirinç", "Soğan", "Nane", "Salça", "Maydanoz"],
    description: "Baharatlı kıymalı harç ile hazırlanan geleneksel ekşili dolma severlerin tercihi.",
    imageEmoji: "🫑"
  },
  "Dana Rosto": {
    id: "dana-rosto",
    name: "Dana Rosto",
    category: "main",
    calories: 420,
    protein: 34,
    carbs: 8,
    fat: 28,
    ingredients: ["Dana kontrfile dilimleri", "Et sosu / Gravy", "Defne yaprağı", "Sarımsak", "Karabiber"],
    description: "İnce dilimlenmiş dana etinin fırınlanıp özel sosu ile harmanlanmasıyla yapılan zengin protein kaynağı.",
    imageEmoji: "🥩"
  },
  "Tavuk Döner-Cips-Lavaş": {
    id: "tavuk-doner-cips-lavas",
    name: "Tavuk Döner, Cips & Lavaş",
    category: "main",
    calories: 580,
    protein: 38,
    carbs: 48,
    fat: 26,
    ingredients: ["Tavuk döner eti", "Lavaş", "Patates kızartması", "Turşu", "Özel baharat sosu"],
    description: "Sıcak lavaş arasında marine edilmiş enfes tavuk döner, yanında çıtır çıtır patates cipsi ile.",
    imageEmoji: "🌯"
  },
  "Etli Patates": {
    id: "etli-patates",
    name: "Etli Patates",
    category: "main",
    calories: 320,
    protein: 20,
    carbs: 22,
    fat: 18,
    ingredients: ["Patates", "Dana eti", "Soğan", "Salça", "Sıcak su", "Karabiber"],
    description: "Ev sıcaklığında, sulu sulu pişmiş etli ve patatesli klasik tencere yemeği.",
    imageEmoji: "🥔"
  },
  "Fırın Tavuk (Baget)": {
    id: "firin-tavuk-baget",
    name: "Fırın Tavuk (Baget)",
    category: "main",
    calories: 340,
    protein: 28,
    carbs: 4,
    fat: 24,
    ingredients: ["Tavuk baget", "Biber salçası sosu", "Kekik", "Sarımsak marinasyonu", "Zeytinyağı"],
    description: "Dışı çıtır, içi yumuşacık, fırın tepsisinde nar gibi kızarmış marine tavuk baget.",
    imageEmoji: "🍗"
  },
  "Saç Kavurma": {
    id: "sac-kavurma",
    name: "Saç Kavurma",
    category: "main",
    calories: 450,
    protein: 32,
    carbs: 6,
    fat: 34,
    ingredients: ["Kuşbaşı kuzu/dana eti", "Yeşil biber", "Domates", "Sarımsak", "Kuyruk yağı / Tereyağı", "Pul biber"],
    description: "İnce döküm saç üzerinde yüksek ateşte sebzelerle sotelenmiş nefis kavurma.",
    imageEmoji: "🍳"
  },
  "Karnıyarık": {
    id: "karniyarik",
    name: "Karnıyarık",
    category: "main",
    calories: 270,
    protein: 14,
    carbs: 14,
    fat: 19,
    ingredients: ["Patlıcan", "Kıyma", "Domates", "Biber", "Sarımsak", "Karabiber", "Maydanoz"],
    description: "Fırınlanmış patlıcanların ortasında sulu kıymalı ve domatesli harika iç harç.",
    imageEmoji: "🍆"
  },
  "Karışık Izgara": {
    id: "karisik-izgara",
    name: "Karışık Izgara",
    category: "main",
    calories: 520,
    protein: 42,
    carbs: 5,
    fat: 38,
    ingredients: ["Köfte", "Tavuk külbastı", "Kuzu pirzola", "Közlenmiş biber/domates", "Kimyon"],
    description: "Köz ateşinde pişmiş köfte ve tavuk çeşitlerinin en lezzetli karışımı.",
    imageEmoji: "🍢"
  },
  "Paşa Kebabı": {
    id: "pasa-kebabi",
    name: "Paşa Kebabı",
    category: "main",
    calories: 390,
    protein: 28,
    carbs: 10,
    fat: 26,
    ingredients: ["Dana eti", "Mantar", "Arpa soğan", "Kaşar peyniri", "Domates sosu"],
    description: "Mantar ve dana etinin kaşarla fırınlanan, saray mutfağı kökenli enfes kebap türü.",
    imageEmoji: "🍲"
  },
  "Mantı": {
    id: "manti",
    name: "Mantı",
    category: "main",
    calories: 410,
    protein: 15,
    carbs: 58,
    fat: 12,
    ingredients: ["Mantı hamuru", "Sarımsaklı yoğurt", "Baharatlı tereyağı sosu", "Sumak", "Kuru nane"],
    description: "Minik bohçalar halinde bükülmüş, üzeri bol sarımsaklı yoğurt ve kızgın tereyağı ile taçlanmış Kayseri mantısı.",
    imageEmoji: "🥟"
  },
  "Pide": {
    id: "pide",
    name: "Pide",
    category: "main",
    calories: 480,
    protein: 22,
    carbs: 64,
    fat: 16,
    ingredients: ["Pide hamuru", "Kaşar peyniri", "Kıyma veya kuşbaşı", "Biber", "Domates"],
    description: "Taş fırında pişen, çıtır kenarlı, bol malzemeli efsanevi Karadeniz/Ege pidesi.",
    imageEmoji: "🍕"
  },
  "Tavuk Fajita": {
    id: "tavuk-fajita",
    name: "Tavuk Fajita",
    category: "main",
    calories: 420,
    protein: 32,
    carbs: 24,
    fat: 19,
    ingredients: ["Jülyen tavuk", "Renkli dolmalık biberler", "Kırmızı soğan", "Fajita baharatı", "Zeytinyağı"],
    description: "Meksika esintili, döküm tavada cızırdayarak pişen baharatlı ve renkli sebzeli jülyen tavuk.",
    imageEmoji: "🫕"
  },
  "Çiftlik Kebabı": {
    id: "ciftlik-kebabi",
    name: "Çiftlik Kebabı",
    category: "main",
    calories: 340,
    protein: 24,
    carbs: 18,
    fat: 20,
    ingredients: ["Kuşbaşı dana eti", "Bezelye", "Patates", "Domates", "Dereotu", "Arpa soğan"],
    description: "Sebzelerin ve dana etinin hafif salçalı sos ile güveç tenceresinde ağır ağır demlenmesi.",
    imageEmoji: "🍲"
  },
  "Tavuk Sote": {
    id: "tavuk-sote",
    name: "Tavuk Sote",
    category: "main",
    calories: 290,
    protein: 26,
    carbs: 8,
    fat: 16,
    ingredients: ["Kuşbaşı tavuk göğsü", "Yeşil biber", "Kırmızı biber", "Domates", "Sarımsak", "Kekik"],
    description: "Tavuk etlerinin taze baharatlar eşliğinde wok tavada hızlıca sotelenmiş hali.",
    imageEmoji: "🥘"
  },
  "Tas Kebabı": {
    id: "tas-kebabi",
    name: "Tas Kebabı",
    category: "main",
    calories: 380,
    protein: 30,
    carbs: 8,
    fat: 26,
    ingredients: ["Dana eti (lokum)", "Arpa soğan", "Sarımsak", "Tereyağı", "Karabiber", "Yenibahar"],
    description: "Kendi suyunda demlenerek pişen, geleneksel aromatik sosa sahip meşhur bir Türk kebabı.",
    imageEmoji: "🍛"
  },
  "Beşamel Soslu Tavuk": {
    id: "besamel-soslu-tavuk",
    name: "Beşamel Soslu Tavuk",
    category: "main",
    calories: 460,
    protein: 34,
    carbs: 16,
    fat: 29,
    ingredients: ["Tavuk eti", "Un", "Süt", "Kaşar peyniri", "Muskat cevizi", "Tereyağı"],
    description: "Sotelenmiş tavukların üzerine ipeksi beşamel sos ve eriyen kaşar peyniri fırınlanması.",
    imageEmoji: "🍲"
  },
  "İslim Kebabı": {
    id: "islim-kebabi",
    name: "İslim Kebabı",
    category: "main",
    calories: 410,
    protein: 25,
    carbs: 14,
    fat: 28,
    ingredients: ["Şerit patlıcanlar", "Dana köfte", "Çeri domates", "Kürdan", "Yeşil biber sosu"],
    description: "Kürdan kebabı olarak da bilinen, köftelerin patlıcan dilimlerine sarılarak domatesle süslendiği fırın kebabı.",
    imageEmoji: "🍆"
  },
  "Et Döner-Cips-Lavaş": {
    id: "et-doner-cips-lavas",
    name: "Et Döner, Cips & Lavaş",
    category: "main",
    calories: 640,
    protein: 42,
    carbs: 52,
    fat: 30,
    ingredients: ["Yaprak et döner", "Lavaş", "Patates cipsi", "Turşu", "Közlenmiş domates"],
    description: "Geleneksel terbiyeli dana yaprak döner, tırnak pide veya lavaş ile enfes bir sunum.",
    imageEmoji: "🌯"
  },
  "Tavuk Şiş-Cips-Lavaş": {
    id: "tavuk-sis-cips-lavas",
    name: "Tavuk Şiş, Cips & Lavaş",
    category: "main",
    calories: 510,
    protein: 35,
    carbs: 45,
    fat: 22,
    ingredients: ["Marine tavuk göğsü", "Çıtır cips", "Lavaş", "Köz biber", "Sumaklı soğan"],
    description: "Şişlerde kurutulmadan sulu bırakılarak közlenmiş yoğurt marinasyonlu özel tavuk şiş.",
    imageEmoji: "🍢"
  },

  // YAN YEMEKLER
  "Pilav": {
    id: "pilav",
    name: "Pilav",
    category: "side",
    calories: 220,
    protein: 3,
    carbs: 42,
    fat: 5,
    ingredients: ["Baldo pirinç", "Şehriye", "Tereyağı", "Tavuk suyu"],
    description: "Tane tane dökülen klasik tereyağlı şehriyeli pirinç pilavı.",
    imageEmoji: "🍚"
  },
  "Bulgur Pilavı": {
    id: "bulgur-pilavi",
    name: "Bulgur Pilavı",
    category: "side",
    calories: 180,
    protein: 5,
    carbs: 35,
    fat: 3,
    ingredients: ["Pilavlık bulgur", "Domates", "Biber", "Tereyağı", "Kuru nane"],
    description: "Düşük glisemik indeksli, domatesli ve biberli nefis lif kaynağı bulgur pilavı.",
    imageEmoji: "🌾"
  },
  "Su Böreği": {
    id: "su-boregi",
    name: "Su Böreği",
    category: "side",
    calories: 320,
    protein: 11,
    carbs: 38,
    fat: 15,
    ingredients: ["Yumurta", "Un", "Ezine peyniri", "Maydanoz", "Tereyağı katları"],
    description: "İncecik katları haşlanıp peynirle fırınlanan geleneksel yumuşak börek bayramı.",
    imageEmoji: "🥠"
  },
  "Makarna": {
    id: "makarna",
    name: "Makarna",
    category: "side",
    calories: 210,
    protein: 6,
    carbs: 40,
    fat: 3,
    ingredients: ["Durum buğdayı makarna", "Hafif domates sosu / tereyağı", "Zeytinyağı"],
    description: "Sosuyla hafifçe harmanlanmış, doyurucu yan lezzet klasiği.",
    imageEmoji: "🍝"
  },
  "Keşkek": {
    id: "keskek",
    name: "Keşkek",
    category: "side",
    calories: 290,
    protein: 12,
    carbs: 36,
    fat: 10,
    ingredients: ["Aşurelik buğday", "Tide edilmiş tavuk/et", "Tereyağı", "Kırmızı toz biber"],
    description: "Kazanlarda dövülerek sakız kıvamına getirilen, UNESCO miras listesindeki geleneksel buğday yemeği.",
    imageEmoji: "🍲"
  },
  "Spagetti": {
    id: "spagetti",
    name: "Spagetti",
    category: "side",
    calories: 230,
    protein: 7,
    carbs: 44,
    fat: 4,
    ingredients: ["Spagetti", "Kekikli domates sosu", "Zeytinyağı"],
    description: "Kekik kokulu domates sosu eşliğinde ince uzun spagetti keyfi.",
    imageEmoji: "🍝"
  },

  // SALATA & MEZELER
  "Cacık": {
    id: "cacik",
    name: "Cacık",
    category: "salad",
    calories: 80,
    protein: 4,
    carbs: 5,
    fat: 5,
    ingredients: ["Süzme yoğurt", "Salatalık", "Sarımsak", "Kuru nane", "Zeytinyağı sızma"],
    description: "Nane ve zeytinyağı dokunuşlu, ferahlatıcı soğuk sarımsaklı yoğurt.",
    imageEmoji: "🥒"
  },
  "Mor Lahana Salatası": {
    id: "mor-lahana-salatasi",
    name: "Mor Lahana Salatası",
    category: "salad",
    calories: 65,
    protein: 1,
    carbs: 8,
    fat: 3,
    ingredients: ["Kırmızı lahana", "Limon suyu", "Zeytinyağı", "Elma sirkesi"],
    description: "Kıtır kıtır kırmızı lahananın limon ve sirkeyle marine edilmiş hali.",
    imageEmoji: "🥗"
  },
  "Karışık Salata": {
    id: "karisik-salata",
    name: "Karışık Salata",
    category: "salad",
    calories: 70,
    protein: 2,
    carbs: 6,
    fat: 5,
    ingredients: ["Marul", "Roka", "Havuç", "Domates", "Soslu zeytinyağı ve limon"],
    description: "Mevsim yeşilliklerinden taze sıkılmış limon soslu zengin bir karışım.",
    imageEmoji: "🥗"
  },
  "Kabak Yoğurtlusu": {
    id: "kabak-yogurtlusu",
    name: "Kabak Yoğurtlusu",
    category: "salad",
    calories: 110,
    protein: 5,
    carbs: 8,
    fat: 7,
    ingredients: ["Rendelenmiş kabak", "Süzme yoğurt", "Ceviz", "Dereotu", "Sarımsak"],
    description: "Sotelenmiş hafif kabak şeritlerinin ceviz, dereotu ve sarımsaklı süzme yoğurtla kaplanması.",
    imageEmoji: "🥣"
  },
  "Çoban Salata": {
    id: "coban-salata",
    name: "Çoban Salata",
    category: "salad",
    calories: 60,
    protein: 1,
    carbs: 7,
    fat: 3,
    ingredients: ["Domates", "Salatalık", "Yeşil biber", "Kuru soğan", "Maydanoz", "Limon sosu"],
    description: "Küp küp doğranmış geleneksel Türk kaşık salatası klasiği.",
    imageEmoji: "🥗"
  },
  "Gavurdağı Salatası": {
    id: "gavurdagi-salata",
    name: "Gavurdağı Salatası",
    category: "salad",
    calories: 140,
    protein: 3,
    carbs: 10,
    fat: 11,
    ingredients: ["Domates", "Ceviz", "Nar ekşisi", "Kuru soğan", "Sumak", "Zeytinyağı"],
    description: "Bol ceviz içi ve kaliteli hakiki nar ekşisiyle tatlandırılmış meşhur Antep salatası.",
    imageEmoji: "🥗"
  },
  "Köz Biber Yoğurtlu": {
    id: "koz-biber-yogurtlu",
    name: "Köz Biber Yoğurtlu",
    category: "salad",
    calories: 95,
    protein: 4,
    carbs: 6,
    fat: 6,
    ingredients: ["Közlenmiş kırmızı kapya biber", "Sarımsaklı süzme yoğurt", "Dereotu"],
    description: "Fırında közlenip kabukları soyulmuş tatlı kırmızı biberlerin kremamsı yoğurtla şöleni.",
    imageEmoji: "🌶️"
  },
  "Patates Salatası": {
    id: "patates-salatasi",
    name: "Patates Salatası",
    category: "salad",
    calories: 160,
    protein: 3,
    carbs: 28,
    fat: 4,
    ingredients: ["Haşlanmış patates", "Taze soğan", "Maydanoz", "Limon", "Zeytinyağı", "Pul biber"],
    description: "Taze yeşillikler ve ekşi limon sosuyla harmanlanmış ılık haşlanmış patates.",
    imageEmoji: "🥗"
  },
  "Biber-Patlıcan Yoğurtlu": {
    id: "biber-patlican-yogurtlu",
    name: "Biber-Patlıcan Yoğurtlu",
    category: "salad",
    calories: 150,
    protein: 4,
    carbs: 12,
    fat: 10,
    ingredients: ["Kızartılmış patlıcan & biber", "Sarımsaklı yoğurt", "Domates sosu (opsiyonel)"],
    description: "Karışık kızartılmış taze sebzelerin yoğurtla dengelenmiş müthiş lezzeti.",
    imageEmoji: "🍆"
  },
  "Mevsim Salata": {
    id: "mevsim-salata",
    name: "Mevsim Salata",
    category: "salad",
    calories: 55,
    protein: 1,
    carbs: 6,
    fat: 3,
    ingredients: ["Göbek marul", "Kırmızı lahana şeritleri", "Havuç rendesi", "Limon", "Zeytinyağı"],
    description: "Taptaze mevsimlik kütür sebzelerin renk harmonisi ve sızma zeytinyağı.",
    imageEmoji: "🥗"
  },
  "Mor Lahana Turşusu": {
    id: "mor-lahana-tursusu",
    name: "Mor Lahana Turşusu",
    category: "salad",
    calories: 40,
    protein: 1,
    carbs: 6,
    fat: 1,
    ingredients: ["Kırmızı lahana", "Sirke", "Kaya tuzu", "Sarımsak", "Limon tuzu"],
    description: "Probiyotik deposu, fermante edilmiş ekşi ve asidik kıtır mor lahana turşusu.",
    imageEmoji: "🧪"
  },
  "Yoğurt": {
    id: "yogurt",
    name: "Yoğurt",
    category: "salad",
    calories: 90,
    protein: 5,
    carbs: 6,
    fat: 5,
    ingredients: ["Ev tipi inek sütü mayalı yoğurt"],
    description: "Yemeklerin yanında sindirimi destekleyen, kalsiyum deposu öz ev yapımı yoğurt.",
    imageEmoji: "🥛"
  },
  "Salata": {
    id: "salata",
    name: "Salata",
    category: "salad",
    calories: 50,
    protein: 1,
    carbs: 5,
    fat: 3,
    ingredients: ["Yeşillikler", "Salatalık", "Limon sosu"],
    description: "Taze ve hafif yeşilliklerden oluşan ferah başlangıç salatası.",
    imageEmoji: "🥗"
  },

  // TATLI, MEYVE VE İÇECEKLER
  "Ayran": {
    id: "ayran",
    name: "Ayran",
    category: "beverage",
    calories: 75,
    protein: 4,
    carbs: 4,
    fat: 4,
    ingredients: ["Yoğurt", "Su", "Tuz"],
    description: "Milli tuzlu ferahlık kaynağı, sindirim dostu probiyotik içecek.",
    imageEmoji: "🥛"
  },
  "Kek": {
    id: "kek",
    name: "Kek",
    category: "dessert",
    calories: 220,
    protein: 4,
    carbs: 32,
    fat: 9,
    ingredients: ["Kakao / Vanilya", "Un", "Yumurta", "Seker", "Sıvı yağ"],
    description: "Hafif nemli yapıda, çay saatlerinin vazgeçilmezi sade veya kakaolu ev keki.",
    imageEmoji: "🍰"
  },
  "Erik": {
    id: "erik",
    name: "Erik",
    category: "dessert",
    calories: 45,
    protein: 1,
    carbs: 11,
    fat: 0,
    ingredients: ["Taze can erik"],
    description: "Yeşil ve kütür kütür tuzlamalık ekşi can eriği.",
    imageEmoji: "🍏"
  },
  "İçecek": {
    id: "icecek",
    name: "İçecek",
    category: "beverage",
    calories: 85,
    protein: 0,
    carbs: 21,
    fat: 0,
    ingredients: ["Meyve suyu veya gazlı meşrubat seçenekleri"],
    description: "Yemekleri ferahlatıcı, gazlı veya gazsız tatlı meşrubat.",
    imageEmoji: "🥤"
  },
  "Şakşuka": {
    id: "saksuka",
    name: "Şakşuka",
    category: "salad", // Bazen salata/meze kolununda olsa da tatlı yerine sunulmuş
    calories: 140,
    protein: 2,
    carbs: 12,
    fat: 10,
    ingredients: ["Patlıcan", "Patates", "Yeşil biber", "Sarımsaklı domates sosu"],
    description: "Kızarmış yaz sebzelerinin zeytinyağlı sarımsaklı domates sosu ile kaplanması.",
    imageEmoji: "🍆"
  },
  "Muz": {
    id: "muz",
    name: "Muz",
    category: "dessert",
    calories: 95,
    protein: 1,
    carbs: 23,
    fat: 0,
    ingredients: ["Yerli Anamur muzu"],
    description: "Potasyum zengini, doyurucu ve enerji verici şifa meyvesi.",
    imageEmoji: "🍌"
  },
  "Tulumba": {
    id: "tulumba",
    name: "Tulumba",
    category: "dessert",
    calories: 280,
    protein: 2,
    carbs: 45,
    fat: 11,
    ingredients: ["Tulumba hamuru döküm", "Özel şerbet", "Tarçın"],
    description: "Dışı çıtır çıtır şeritli, içi sulu şerbetli sevilen bir hamur tatlısı.",
    imageEmoji: "🍯"
  },
  "Trileçe": {
    id: "trilece",
    name: "Trileçe",
    category: "dessert",
    calories: 310,
    protein: 6,
    carbs: 42,
    fat: 13,
    ingredients: ["Pandispanya kek", "Üç çeşit süt karışımı", "Karamel sosu kaplama"],
    description: "Süt şerbetiyle ıslanmış yumuşacık balkan pandispanyasının karamelle rüyası.",
    imageEmoji: "🍰"
  },
  "Bisküvili Pasta": {
    id: "biskuvili-pasta",
    name: "Bisküvili Pasta",
    category: "dessert",
    calories: 240,
    protein: 4,
    carbs: 38,
    fat: 8,
    ingredients: ["Petibör bisküvi", "Kakaolu puding", "Hindistan cevizi tozu"],
    description: "Petibör bisküvilerin pudingle kat kat dizildiği, nostaljik anne pastası lezzeti.",
    imageEmoji: "🍰"
  },
  "Kayısı": {
    id: "kayisi",
    name: "Kayısı",
    category: "dessert",
    calories: 50,
    protein: 1,
    carbs: 12,
    fat: 0,
    ingredients: ["Olgun taze Malatya kayısısı"],
    description: "Kadifemsi kabuğuyla tatlı ve sulu yaz kayısısı.",
    imageEmoji: "🍑"
  },
  "Çiğköfte": {
    id: "cigkofte",
    name: "Çiğköfte",
    category: "salad", // Süt/tatlı yerinde bitkisel meze
    calories: 120,
    protein: 3,
    carbs: 19,
    fat: 4,
    ingredients: ["İnce esmer bulgur", "İsot", "Salça", "Baharat karması", "Nar ekşisi", "Ceviz içi"],
    description: "Geleneksel etsiz yoğurulan, acı ve ekşisi bol baharat şöleni.",
    imageEmoji: "🧆"
  },
  "Kiraz": {
    id: "kiraz",
    name: "Kiraz",
    category: "dessert",
    calories: 60,
    protein: 1,
    carbs: 14,
    fat: 0,
    ingredients: ["Kemalpaşa taze napolyon kirazı"],
    description: "Haziran ayının parlayan incisi, sulu ve kıpkırmızı tatlı kiraz taneleri.",
    imageEmoji: "🍒"
  },
  "Kadayıflı Dondurma": {
    id: "kadayifli-dondurma",
    name: "Kadayıflı Dondurma",
    category: "dessert",
    calories: 340,
    protein: 5,
    carbs: 48,
    fat: 14,
    ingredients: ["Kavrulmuş çıtır tel kadayıf", "Maraş usulü sade dondurma", "Antep fıstığı tozu"],
    description: "Tereyağında kavrulmuş çıtır kadayıf telleri arasında soğuk Maraş dondurması uykusu.",
    imageEmoji: "🍨"
  }
};

// Haziran 2026 Yemek Listesi (Görüntülenen tabloda tam 30 gün)
export const JUNE_2026_MENU: DayMenu[] = [
  {
    date: "2026-06-01",
    dayName: "Pazartesi",
    mainDish: "Taze Fasulye",
    sideDish: "Bulgur Pilavı",
    saladAppetizer: "Cacık",
    dessertFruitBeverage: "Kek",
    isWeekend: false,
    isHandwrittenCorrection: true,
    originalMeals: {
      mainDish: "Orman Kebabı",
      sideDish: "Pilav",
      saladAppetizer: "Mor Lahana Salatası",
      dessertFruitBeverage: "Ayran"
    },
    note: "Elde yazılan kurşun kalem düzeltmesiyle Salı menüsü ile yer değiştirilmiştir."
  },
  {
    date: "2026-06-02",
    dayName: "Salı",
    mainDish: "Orman Kebabı",
    sideDish: "Pilav",
    saladAppetizer: "Mor Lahana Salatası",
    dessertFruitBeverage: "Ayran",
    isWeekend: false,
    isHandwrittenCorrection: true,
    originalMeals: {
      mainDish: "Taze Fasulye",
      sideDish: "Bulgur Pilavı",
      saladAppetizer: "Cacık",
      dessertFruitBeverage: "Kek"
    },
    note: "Elde yazılan kurşun kalem düzeltmesiyle Pazartesi menüsü ile yer değiştirilmiştir."
  },
  {
    date: "2026-06-03",
    dayName: "Çarşamba",
    mainDish: "Biber Dolması",
    sideDish: "Su Böreği",
    saladAppetizer: "Karışık Salata",
    dessertFruitBeverage: "Yoğurt",
    isWeekend: false
  },
  {
    date: "2026-06-04",
    dayName: "Perşembe",
    mainDish: "Dana Rosto",
    sideDish: "Pilav",
    saladAppetizer: "Kabak Yoğurtlusu",
    dessertFruitBeverage: "Erik",
    isWeekend: false
  },
  {
    date: "2026-06-05",
    dayName: "Cuma",
    mainDish: "Tavuk Döner-Cips-Lavaş",
    sideDish: "Pilav",
    saladAppetizer: "Çoban Salata",
    dessertFruitBeverage: "İçecek",
    isWeekend: false
  },
  {
    date: "2026-06-06",
    dayName: "Cumartesi",
    mainDish: "-",
    sideDish: "-",
    saladAppetizer: "-",
    dessertFruitBeverage: "-",
    isWeekend: true,
    note: "Hafta sonu tatili."
  },
  {
    date: "2026-06-07",
    dayName: "Pazar",
    mainDish: "-",
    sideDish: "-",
    saladAppetizer: "-",
    dessertFruitBeverage: "-",
    isWeekend: true,
    note: "Hafta sonu tatili."
  },
  {
    date: "2026-06-08",
    dayName: "Pazartesi",
    mainDish: "Etli Patates",
    sideDish: "Bulgur Pilavı",
    saladAppetizer: "Cacık",
    dessertFruitBeverage: "Şakşuka",
    isWeekend: false
  },
  {
    date: "2026-06-09",
    dayName: "Salı",
    mainDish: "Fırın Tavuk (Baget)",
    sideDish: "Makarna",
    saladAppetizer: "Gavurdağı Salatası",
    dessertFruitBeverage: "İçecek",
    isWeekend: false
  },
  {
    date: "2026-06-10",
    dayName: "Çarşamba",
    mainDish: "Saç Kavurma",
    sideDish: "Pilav",
    saladAppetizer: "Cacık",
    dessertFruitBeverage: "Muz",
    isWeekend: false
  },
  {
    date: "2026-06-11",
    dayName: "Perşembe",
    mainDish: "Karnıyarık",
    sideDish: "Pilav",
    saladAppetizer: "Köz Biber Yoğurtlu",
    dessertFruitBeverage: "Tulumba",
    isWeekend: false
  },
  {
    date: "2026-06-12",
    dayName: "Cuma",
    mainDish: "Karışık Izgara",
    sideDish: "Pilav",
    saladAppetizer: "Salata",
    dessertFruitBeverage: "İçecek",
    isWeekend: false
  },
  {
    date: "2026-06-13",
    dayName: "Cumartesi",
    mainDish: "-",
    sideDish: "-",
    saladAppetizer: "-",
    dessertFruitBeverage: "-",
    isWeekend: true,
    note: "Hafta sonu tatili."
  },
  {
    date: "2026-06-14",
    dayName: "Pazar",
    mainDish: "-",
    sideDish: "-",
    saladAppetizer: "-",
    dessertFruitBeverage: "-",
    isWeekend: true,
    note: "Hafta sonu tatili."
  },
  {
    date: "2026-06-15",
    dayName: "Pazartesi",
    mainDish: "Paşa Kebabı",
    sideDish: "Bulgur Pilavı",
    saladAppetizer: "Cacık",
    dessertFruitBeverage: "Trileçe",
    isWeekend: false
  },
  {
    date: "2026-06-16",
    dayName: "Salı",
    mainDish: "Mantı",
    sideDish: "Su Böreği",
    saladAppetizer: "Patates Salatası",
    dessertFruitBeverage: "Bisküvili Pasta",
    isWeekend: false
  },
  {
    date: "2026-06-17",
    dayName: "Çarşamba",
    mainDish: "Pide",
    sideDish: "Keşkek",
    saladAppetizer: "Salata",
    dessertFruitBeverage: "İçecek",
    isWeekend: false
  },
  {
    date: "2026-06-18",
    dayName: "Perşembe",
    mainDish: "Tavuk Fajita",
    sideDish: "Makarna",
    saladAppetizer: "Karışık Salata",
    dessertFruitBeverage: "Kayısı",
    isWeekend: false
  },
  {
    date: "2026-06-19",
    dayName: "Cuma",
    mainDish: "Çiftlik Kebabı",
    sideDish: "Pilav",
    saladAppetizer: "Biber-Patlıcan Yoğurtlu",
    dessertFruitBeverage: "Çiğköfte",
    isWeekend: false
  },
  {
    date: "2026-06-20",
    dayName: "Cumartesi",
    mainDish: "-",
    sideDish: "-",
    saladAppetizer: "-",
    dessertFruitBeverage: "-",
    isWeekend: true,
    note: "Hafta sonu tatili."
  },
  {
    date: "2026-06-21",
    dayName: "Pazar",
    mainDish: "-",
    sideDish: "-",
    saladAppetizer: "-",
    dessertFruitBeverage: "-",
    isWeekend: true,
    note: "Hafta sonu tatili."
  },
  {
    date: "2026-06-22",
    dayName: "Pazartesi",
    mainDish: "Tavuk Sote",
    sideDish: "Pilav",
    saladAppetizer: "Mevsim Salata",
    dessertFruitBeverage: "Ayran",
    isWeekend: false
  },
  {
    date: "2026-06-23",
    dayName: "Salı",
    mainDish: "Tas Kebabı",
    sideDish: "Bulgur Pilavı",
    saladAppetizer: "Cacık",
    dessertFruitBeverage: "Kiraz",
    isWeekend: false
  },
  {
    date: "2026-06-24",
    dayName: "Çarşamba",
    mainDish: "Beşamel Soslu Tavuk",
    sideDish: "Makarna",
    saladAppetizer: "Mor Lahana Turşusu",
    dessertFruitBeverage: "Kadayıflı Dondurma",
    isWeekend: false
  },
  {
    date: "2026-06-25",
    dayName: "Perşembe",
    mainDish: "İslim Kebabı",
    sideDish: "Pilav",
    saladAppetizer: "Yoğurt",
    dessertFruitBeverage: "Salata",
    isWeekend: false
  },
  {
    date: "2026-06-26",
    dayName: "Cuma",
    mainDish: "Et Döner-Cips-Lavaş",
    sideDish: "Pilav",
    saladAppetizer: "Karışık Salata",
    dessertFruitBeverage: "İçecek",
    isWeekend: false
  },
  {
    date: "2026-06-27",
    dayName: "Cumartesi",
    mainDish: "-",
    sideDish: "-",
    saladAppetizer: "-",
    dessertFruitBeverage: "-",
    isWeekend: true,
    note: "Hafta sonu tatili."
  },
  {
    date: "2026-06-28",
    dayName: "Pazar",
    mainDish: "-",
    sideDish: "-",
    saladAppetizer: "-",
    dessertFruitBeverage: "-",
    isWeekend: true,
    note: "Hafta sonu tatili."
  },
  {
    date: "2026-06-29",
    dayName: "Pazartesi",
    mainDish: "Tavuk Şiş-Cips-Lavaş",
    sideDish: "Pilav",
    saladAppetizer: "Salata",
    dessertFruitBeverage: "İçecek",
    isWeekend: false
  },
  {
    date: "2026-06-30",
    dayName: "Salı",
    mainDish: "Taze Fasulye",
    sideDish: "Spagetti",
    saladAppetizer: "Cacık",
    dessertFruitBeverage: "Kek",
    isWeekend: false
  }
];
