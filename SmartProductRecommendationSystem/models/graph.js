// =====================================================
// Graph Implementation for Related Products
// =====================================================

export class ProductGraph {
    constructor() {
        this.graph = {};
    }

    buildGraph(products) {
        const categoryMap = {};
        for (let p of Object.values(products)) {
            if (!categoryMap[p.category]) categoryMap[p.category] = [];
            categoryMap[p.category].push(p.id);
        }

        for (let cat in categoryMap) {
            const ids = categoryMap[cat];
            ids.forEach(id1 => {
                if (!this.graph[id1]) this.graph[id1] = new Set();
                ids.forEach(id2 => {
                    if (id1 !== id2) this.graph[id1].add(id2);
                });
            });
        }
    }

    getRelated(productId, products) {
        if (!this.graph[productId]) return [];
        return Array.from(this.graph[productId]).map(id => products[id]);
    }
}
