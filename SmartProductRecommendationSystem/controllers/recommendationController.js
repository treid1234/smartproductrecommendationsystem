import { MaxHeap, MinHeap } from "../models/heap.js";
import { ProductGraph } from "../models/graph.js";
import { mergeSort } from "../utils/sorting.js";
import { products } from "../data/products.js";

export class RecommendationSystem {
    constructor() {
        this.graph = new ProductGraph();
        this.maxHeap = new MaxHeap();
        this.minHeap = new MinHeap();
    }

    initialize() {
        this.graph.buildGraph(products);
        Object.values(products).forEach(p => {
            this.maxHeap.insert(p);
            this.minHeap.insert(p);
        });
    }

    getTrendingProducts(k = 3) {
        return this.maxHeap.getTopK(k);
    }

    getCheapestProducts(k = 3) {
        return this.minHeap.getTopK(k);
    }

    getRelatedProducts(productId) {
        return this.graph.getRelated(productId, products);
    }

    recommend(productId) {
        const related = this.getRelatedProducts(productId);
        if (!related.length) return [];
        const sorted = mergeSort(related, "popularity").reverse();
        return sorted.slice(0, 3);
    }

    searchProductByName(name) {
        return Object.values(products).filter(p =>
            p.name.toLowerCase().includes(name.toLowerCase())
        );
    }
}
