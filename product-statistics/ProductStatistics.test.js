const ProductStatistics = require('./ProductStatistics');

const products1 = [
  { name: 'Laptop',   category: 'Elektronika', price: 300000 },
  { name: 'Telefon',  category: 'Elektronika', price: 150000 },
  { name: 'Póló',     category: 'Ruházat',     price: 5000   },
  { name: 'Nadrág',   category: 'Ruházat',     price: 8000   },
  { name: 'Könyv',    category: 'Irodalom',    price: 3000   },
];

const products2 = [
  { name: 'Monitor',  category: 'Elektronika', price: 120000 },
  { name: 'Egér',     category: 'Elektronika', price: 8000   },
  { name: 'Ing',      category: 'Ruházat',     price: 12000  },
];

describe('getAveragePrice', () => {
  test('5 termék átlagára helyesen számolódik', () => {
    const stats = new ProductStatistics(products1);
    expect(stats.getAveragePrice()).toBe(93200);
  });

  test('3 termék átlagára helyesen számolódik', () => {
    const stats = new ProductStatistics(products2);
    expect(stats.getAveragePrice()).toBeCloseTo(46666.67, 2);
  });
});

describe('getMostExpensiveProduct', () => {
  test('Az 1. listában a legdrágább a Laptop', () => {
    const stats = new ProductStatistics(products1);
    expect(stats.getMostExpensiveProduct()).toEqual(
      { name: 'Laptop', category: 'Elektronika', price: 300000 }
    );
  });

  test('A 2. listában a legdrágább a Monitor', () => {
    const stats = new ProductStatistics(products2);
    expect(stats.getMostExpensiveProduct()).toEqual(
      { name: 'Monitor', category: 'Elektronika', price: 120000 }
    );
  });
});

describe('getCheapestProduct', () => {
  test('Az 1. listában a legolcsóbb a Könyv', () => {
    const stats = new ProductStatistics(products1);
    expect(stats.getCheapestProduct()).toEqual(
      { name: 'Könyv', category: 'Irodalom', price: 3000 }
    );
  });

  test('A 2. listában a legolcsóbb az Egér', () => {
    const stats = new ProductStatistics(products2);
    expect(stats.getCheapestProduct()).toEqual(
      { name: 'Egér', category: 'Elektronika', price: 8000 }
    );
  });
});

describe('getAveragePriceByCategory', () => {
  test('Elektronika átlagára az 1. listában', () => {
    const stats = new ProductStatistics(products1);
    expect(stats.getAveragePriceByCategory('Elektronika')).toBe(225000);
  });

  test('Ruházat átlagára az 1. listában', () => {
    const stats = new ProductStatistics(products1);
    expect(stats.getAveragePriceByCategory('Ruházat')).toBe(6500);
  });

  test('Irodalom átlagára az 1. listában (1 elem)', () => {
    const stats = new ProductStatistics(products1);
    expect(stats.getAveragePriceByCategory('Irodalom')).toBe(3000);
  });

  test('Elektronika átlagára a 2. listában', () => {
    const stats = new ProductStatistics(products2);
    expect(stats.getAveragePriceByCategory('Elektronika')).toBe(64000);
  });
});

describe('getAveragePriceGroupByCategory', () => {
  test('Az 1. lista helyes csoportosítást ad vissza', () => {
    const stats = new ProductStatistics(products1);
    expect(stats.getAveragePriceGroupByCategory()).toEqual({
      Elektronika: 225000,
      Ruházat: 6500,
      Irodalom: 3000,
    });
  });

  test('A 2. lista helyes csoportosítást ad vissza', () => {
    const stats = new ProductStatistics(products2);
    expect(stats.getAveragePriceGroupByCategory()).toEqual({
      Elektronika: 64000,
      Ruházat: 12000,
    });
  });
});