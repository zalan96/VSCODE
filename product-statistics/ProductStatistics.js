class ProductStatistics {
  constructor(products) {
    this.products = products;
  }

  getAveragePrice() {
    const sum = this.products.reduce((acc, p) => acc + p.price, 0);
    return sum / this.products.length;
  }

  getMostExpensiveProduct() {
    return this.products.reduce((max, p) => p.price > max.price ? p : max);
  }

  getCheapestProduct() {
    return this.products.reduce((min, p) => p.price < min.price ? p : min);
  }

  getAveragePriceByCategory(category) {
    const filtered = this.products.filter(p => p.category === category);
    const sum = filtered.reduce((acc, p) => acc + p.price, 0);
    return sum / filtered.length;
  }

  getAveragePriceGroupByCategory() {
    const groups = {};

    this.products.forEach(p => {
      if (!groups[p.category]) {
        groups[p.category] = { sum: 0, count: 0 };
      }
      groups[p.category].sum += p.price;
      groups[p.category].count += 1;
    });

    const result = {};
    for (const category in groups) {
      result[category] = groups[category].sum / groups[category].count;
    }

    return result;
  }
}

module.exports = ProductStatistics;