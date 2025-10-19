# 🧠 Smart Product Recommendation System (Graph + Heap)

### Author: Tamara Reid  
### Course: Algorithms and Structural Foundations  
### Instructor: Yashi Girdhar  
### Date: [Submission Date]

---

## 📘 Project Overview

The **Smart Product Recommendation System** simulates how e-commerce platforms such as Amazon or Shopify recommend related and trending products efficiently using core data structures and algorithms.  
This project demonstrates the use of **Graphs**, **Heaps**, and **Sorting/Search algorithms** to generate intelligent product recommendations without relying on external libraries or a front-end interface.

---

## 🧩 Features Implemented

| Feature | Data Structure / Algorithm | Description |
|----------|----------------------------|--------------|
| **Product Storage** | Dictionary (Hash Map) | Stores all products for O(1) CRUD operations. |
| **Trending Products** | Max Heap | Retrieves top-k most popular products based on popularity score. |
| **Cheapest Products** | Min Heap | Retrieves top-k lowest-priced products efficiently. |
| **Related Products** | Graph (Adjacency List) | Builds relationships between products of the same category. |
| **Recommendations** | Graph Traversal + Merge Sort | Finds related products and ranks them by popularity. |
| **Sorting** | Merge Sort | Sorts product arrays efficiently in O(n log n). |
| **Search** | Linear Search | Case-insensitive keyword search by product name. |

---

## 🧮 Time and Space Complexity Analysis

| Operation | Data Structure | Time Complexity | Space Complexity | Notes |
|------------|----------------|------------------|-------------------|-------|
| Add / Update / Delete Product | Dictionary | O(1) | O(n) | Hash-based operations |
| Search by Name | Array (filter) | O(n) | O(1) | Linear scan |
| Insert / Extract (Heap) | Heap | O(log n) | O(n) | Maintains heap property |
| Get Top K | Heap | O(k log n) | O(n) | Efficient for ranking |
| Build Graph | Graph | O(V + E) | O(V + E) | Adjacency list structure |
| Traverse Graph | Graph | O(V + E) | O(V + E) | DFS/BFS-based relationship search |
| Merge Sort | Array | O(n log n) | O(n) | Divide and conquer |
| Recommendation Function | Graph + Sort | O(V + E + n log n) | O(n) | Combines traversal + sorting |

---

## ⚖️ Trade-Offs and Design Decisions

| Design Choice | Trade-Off |
|----------------|------------|
| **Dictionaries for product storage** | O(1) lookup speed, but no inherent order. |
| **Heap for trending/cheapest products** | Fast top-k retrieval, but needs rebalancing when popularity or price changes. |
| **Graph for relationships** | Efficient category-based lookup, but requires additional memory for adjacency lists. |
| **Merge Sort vs. JS native sort** | More predictable complexity (O(n log n)) and stable sorting behavior, but higher memory overhead. |
| **No database** | Lightweight and easy to test locally; not persistent between runs. |

---

## 🧠 System Architecture

