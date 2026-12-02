export const DIRECTORY_CHECKED = "November 30, 2026";
export const DOWNTOWN_CATEGORIES = [
  { key: "all", label: "All stops" },
  { key: "food-drink", label: "Food & Drink" },
  { key: "shopping", label: "Shopping" },
  { key: "outdoors", label: "Bikes & Outdoors" },
];

// Contact details and outbound links checked against the Chamber directory.
// Hours are deliberately left to the business rather than inferred from category.
export const DOWNTOWN_BUSINESSES = [
  { num: "01", category: "food-drink", name: "Coffee Sknobs", address: "103 W McPherson St", phone: "660-687-0070", website: "https://coffeesknobs.square.site/", description: "Start with a coffee and a little time to settle into town.", note: "Coffee stop", anchor: "coffee-sknobs" },
  { num: "02", category: "food-drink", name: "Jack’s Legacy Pizza & Golf", address: "104 N State St", phone: "660-233-8004", website: "https://www.facebook.com/JacksLegacyKN/photos", description: "Make a meal of your State Street visit, with pizza and indoor golf under one roof.", note: "Food & indoor golf", anchor: "jacks-legacy" },
  { num: "03", category: "food-drink", name: "Lost Art Taproom", address: "101 N State St", phone: "660-624-7659", website: "https://www.facebook.com/profile.php?id=100075955058423", description: "Leave room in the afternoon for a local taproom stop.", note: "Local taproom", anchor: "lost-art" },
  { num: "04", category: "shopping", name: "Always Vintage Antiques and Oddities", address: "103 S State St", phone: "913-787-3001", website: "https://www.facebook.com/profile.php/?id=100085531914675", description: "Take a slow browse through antiques, oddities, and unexpected finds.", note: "Antiques & oddities", anchor: "always-vintage" },
  { num: "05", category: "outdoors", name: "Drew’s Bike Shop", address: "120 N State St", phone: "660-262-2600", website: "https://www.drewsbikeshop.com/", description: "A State Street stop for bikes, parts, and service before your next ride.", note: "Bikes & service", anchor: "drews-bike-shop" },
  { num: "06", category: "shopping", name: "Sparrow’s Nest Christian Book Store", address: "110 N State St", phone: "660-563-7777", website: "https://www.facebook.com/sparrowsnestchristianbookstore", description: "Add a bookstore browse to your walk along North State Street.", note: "Books & browsing", anchor: "sparrows-nest" },
];

export function businessDirections(business) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${business.name}, ${business.address}, Knob Noster, MO`)}`;
}
