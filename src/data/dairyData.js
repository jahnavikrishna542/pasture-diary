export const PRODUCTS = [
  {
    name: "A2 Cow Milk",
    category: "Milk",
    unit: "1 L",
    price: 72,
    rating: 4.8,
    desc: "Fresh daily milk",
    photoId: "photo-1563636619-e565cd1e9f99",
  },
  {
    name: "Premium Buffalo Milk",
    category: "Milk",
    unit: "1 L",
    price: 68,
    rating: 4.7,
    desc: "Rich, creamy milk",
    photoId: "photo-1563636619-e565cd1e9f99",
  },
  {
    name: "Organic Cow Milk",
    category: "Milk",
    unit: "1 L",
    price: 70,
    rating: 4.8,
    desc: "Farm-fresh cow milk",
    photoId: "photo-1563636619-e565cd1e9f99",
  },
  {
    name: "Bilona A2 Ghee",
    category: "Ghee & Butter",
    unit: "500 g",
    price: 699,
    rating: 4.9,
    desc: "Traditional golden ghee",
    photoId: "photo-1631452180519-c014fe946bc7",
  },
  {
    name: "Farm Fresh Paneer",
    category: "Paneer & Cheese",
    unit: "500 g",
    price: 180,
    rating: 4.8,
    desc: "Soft fresh paneer",
    photoId: "photo-1631452180519-c014fe946bc7",
  },
  {
    name: "Cultured Butter",
    category: "Ghee & Butter",
    unit: "250 g",
    price: 220,
    rating: 4.7,
    desc: "Creamy cultured butter",
    photoId: "photo-1589985270826-4b7bb135bc9d",
  },
  {
    name: "Fresh Cream",
    category: "Milk",
    unit: "500 ml",
    price: 250,
    rating: 4.8,
    desc: "Smooth dairy cream",
    photoId: "photo-1488477181946-6428a0291777",
  },
  {
    name: "Organic Curd",
    category: "Curd & Buttermilk",
    unit: "500 g",
    price: 60,
    rating: 4.7,
    desc: "Thick, cultured curd",
    photoId: "photo-1488477181946-6428a0291777",
  },
  {
    name: "Traditional Buttermilk",
    category: "Curd & Buttermilk",
    unit: "200 ml",
    price: 40,
    rating: 4.8,
    desc: "Refreshing cultured drink",
    photoId: "photo-1544145945-f90425340c7e",
  },
  {
    name: "Premium Cheese",
    category: "Paneer & Cheese",
    unit: "200 g",
    price: 320,
    rating: 4.8,
    desc: "Artisan-style cheese",
    photoId: "photo-1486297678162-eb2a19b0a32d",
  },
];

export const CATS = [
  "All",
  "Milk",
  "Ghee & Butter",
  "Paneer & Cheese",
  "Curd & Buttermilk",
];

export const PLANS = [
  { name: "Daily Milk Delivery", unit: "1 L", period: "day", price: 72 },
  { name: "Weekly Dairy Subscription", unit: "2 L", period: "week", price: 384, popular: true },
  { name: "Monthly Family Subscription", unit: "4 L", period: "month", price: 1440 },
];

export const REVIEWS = [
  ["“Pure, fresh and delicious! The quality is truly premium.”", "Priya Sharma"],
  ["“The dairy arrived fresh and on time. Highly recommended!”", "Rohan Mehta"],
  ["“A lovely farm-to-home experience.”", "Neha Kapoor"],
];

export const productImage = (photoId) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=600&q=80`;

export const formatMoney = (n) => "₹" + Number(n).toLocaleString("en-IN");