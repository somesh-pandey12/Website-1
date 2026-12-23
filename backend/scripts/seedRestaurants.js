import "dotenv/config";
import mongoose from "mongoose";
import foodModel from "../models/foodModel.js";

// Run: npm run seed:restaurants  (adds 20 demo restaurants, 2 dishes each; deletes nothing)
const img = (id) => `https://images.unsplash.com/photo-${id}?w=400`;
const IMAGES = {
  Burger: img("1568901346375-23c9450c58cd"), Pizza: img("1513104890138-7c749659a591"),
  Rolls: img("1626132647523-66f5bf380027"), "Pure Veg": img("1565557623262-b51c2513a641"),
  Salad: img("1512621776951-a57141f2eefd"), Sandwich: img("1528735602780-2552fd46c7af"),
  Pasta: img("1563379091339-03b21ab4a4f8"), Noodles: img("1585032226651-759b368d7246"),
  Cake: img("1578985545062-69928b1d9587"), Desserts: img("1551024601-bec78aea704b")
};

// restaurant, then two dishes as [name, category, price, isVeg]
const DATA = [
  ["Burger Adda", ["Aloo Tikki Burger", "Burger", 79], ["Crispy Chicken Burger", "Burger", 149, false]],
  ["Pizza Point", ["Margherita Pizza", "Pizza", 199], ["Farmhouse Pizza", "Pizza", 299]],
  ["Roll Junction", ["Paneer Kathi Roll", "Rolls", 129], ["Chicken Egg Roll", "Rolls", 149, false]],
  ["Punjabi Rasoi", ["Paneer Butter Masala", "Pure Veg", 260], ["Chole Bhature", "Pure Veg", 140]],
  ["Green Bowl", ["Sprout Salad", "Salad", 120], ["Paneer Protein Salad", "Salad", 190]],
  ["Sandwich Street", ["Bombay Grill Sandwich", "Sandwich", 110], ["Chicken Mayo Sandwich", "Sandwich", 160, false]],
  ["Pasta House", ["Pink Sauce Pasta", "Pasta", 210], ["Pesto Pasta", "Pasta", 230]],
  ["Wok Express", ["Veg Chowmein", "Noodles", 120], ["Chicken Hakka Noodles", "Noodles", 180, false]],
  ["Cake Corner", ["Chocolate Truffle Cake", "Cake", 480], ["Pineapple Cake", "Cake", 390]],
  ["Meetha Ghar", ["Gulab Jamun", "Desserts", 90], ["Rasmalai", "Desserts", 120]],
  ["Delhi Chaat Co", ["Raj Kachori", "Pure Veg", 100], ["Pav Bhaji", "Pure Veg", 130]],
  ["South Tadka", ["Masala Dosa", "Pure Veg", 120], ["Idli Sambar", "Pure Veg", 80]],
  ["Cheesy Crust", ["Paneer Tikka Pizza", "Pizza", 319], ["Chicken Pepperoni Pizza", "Pizza", 379, false]],
  ["The Bun Stop", ["Veg Cheese Burger", "Burger", 119], ["Paneer Zinger Burger", "Burger", 159]],
  ["Frankie Hub", ["Veg Frankie", "Rolls", 90], ["Chicken Tikka Roll", "Rolls", 169, false]],
  ["Momo Mandi", ["Chilli Garlic Noodles", "Noodles", 140], ["Singapore Noodles", "Noodles", 160]],
  ["Italiano Cafe", ["Mac and Cheese", "Pasta", 220], ["Chicken Alfredo Pasta", "Pasta", 280, false]],
  ["Sweet Tooth", ["Brownie Sundae", "Desserts", 170], ["Butterscotch Cake", "Cake", 420]],
  ["Toast Town", ["Cheese Chilli Toast", "Sandwich", 120], ["Veg Club Sandwich", "Sandwich", 150]],
  ["Fresh Farm Kitchen", ["Fruit Salad Bowl", "Salad", 130], ["Veg Thali", "Pure Veg", 220]]
];

const foods = DATA.flatMap(([restaurant, ...dishes], i) =>
  dishes.map(([name, category, price, isVeg = true]) => ({
    name, category, price, isVeg, restaurant, image: IMAGES[category],
    description: `Freshly made ${name.toLowerCase()} from ${restaurant}`,
    rating: 3.8 + (i % 5) * 0.2
  }))
);

try {
  await mongoose.connect(process.env.MONGODB_URI);
  const result = await foodModel.bulkWrite(foods.map((f) => ({
    updateOne: { filter: { name: f.name, restaurant: f.restaurant }, update: { $setOnInsert: f }, upsert: true }
  })));
  console.log(`Added ${result.upsertedCount} dishes`);
} catch (error) {
  console.error("Seed failed:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
