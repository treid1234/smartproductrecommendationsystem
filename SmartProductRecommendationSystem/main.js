import { RecommendationSystem } from "./controllers/recommendationController.js";

const system = new RecommendationSystem();
system.initialize();

console.log("\n===== SMART PRODUCT RECOMMENDATION SYSTEM =====");
console.log("Top Trending Products:");
console.table(system.getTrendingProducts());

console.log("Cheapest Products:");
console.table(system.getCheapestProducts());

console.log("Recommendations for 'Phone' (ID: 2):");
console.table(system.recommend(2));

console.log("Related Products to 'Headphones' (ID: 5):");
console.table(system.getRelatedProducts(5));

console.log("Search Results for 'phone':");
console.table(system.searchProductByName("phone"));
