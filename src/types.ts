/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface DishDetails {
  id: string;
  name: string;
  category: 'main' | 'side' | 'salad' | 'dessert' | 'beverage';
  calories: number;
  protein: number; // in grams
  carbs: number; // in grams
  fat: number; // in grams
  ingredients: string[];
  description: string;
  imageEmoji: string;
}

export interface DayMenu {
  date: string; // YYYY-MM-DD
  dayName: 'Pazartesi' | 'Salı' | 'Çarşamba' | 'Perşembe' | 'Cuma' | 'Cumartesi' | 'Pazar';
  soup?: string;
  mainDish: string;
  sideDish: string;
  saladAppetizer: string;
  dessertFruitBeverage: string;
  isWeekend: boolean;
  isHandwrittenCorrection?: boolean;
  originalMeals?: {
    mainDish: string;
    sideDish: string;
    saladAppetizer: string;
    dessertFruitBeverage: string;
  };
  note?: string;
  userRating?: number; // 1 to 5 stars
  userReview?: string;
}
