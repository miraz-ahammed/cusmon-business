export type Category = "Coffee" | "Breakfast" | "Dessert";

export type MenuItem = {
  id: number;
  name: string;
  price: number;
  category: Category;
  emoji: string;
  veg: boolean;
  spicy: boolean;
  popular: boolean;
};

export const menu: MenuItem[] = [
  { id: 1, name: "Cappuccino", price: 220, category: "Coffee", emoji: "☕", veg: true, spicy: false, popular: true },
  { id: 2, name: "Iced Latte", price: 260, category: "Coffee", emoji: "🧋", veg: true, spicy: false, popular: false },
  { id: 3, name: "Espresso", price: 160, category: "Coffee", emoji: "☕", veg: true, spicy: false, popular: false },
  { id: 4, name: "Chicken Sandwich", price: 320, category: "Breakfast", emoji: "🥪", veg: false, spicy: true, popular: true },
  { id: 5, name: "Pancake Stack", price: 290, category: "Breakfast", emoji: "🥞", veg: true, spicy: false, popular: true },
  { id: 6, name: "Masala Omelette", price: 180, category: "Breakfast", emoji: "🍳", veg: false, spicy: true, popular: false },
  { id: 7, name: "Chocolate Brownie", price: 200, category: "Dessert", emoji: "🍫", veg: true, spicy: false, popular: true },
  { id: 8, name: "Cheesecake", price: 340, category: "Dessert", emoji: "🍰", veg: true, spicy: false, popular: false },
];