const EmployeeStatistics = require('./EmployeeStatistics');

// Adathalmazok
const hospital = [
  { name: "Dr. Kovács Péter",    age: 52, salary: 850000 },
  { name: "Dr. Nagy Eszter",     age: 38, salary: 920000 },
  { name: "Tóth Mária",          age: 29, salary: 380000 },
  { name: "Szabó István",        age: 45, salary: 420000 },
  { name: "Dr. Fekete Zoltán",   age: 61, salary: 1100000 },
];

const itCompany = [
  { name: "Kiss Ádám",           age: 24, salary: 550000 },
  { name: "Horváth Dóra",        age: 31, salary: 720000 },
  { name: "Varga Bence",         age: 27, salary: 630000 },
  { name: "Molnár Réka",         age: 35, salary: 890000 },
  { name: "Fehér Tamás",         age: 42, salary: 980000 },
];

const restaurant = [
  { name: "Gál Norbert",         age: 33, salary: 410000 },
  { name: "Balogh Krisztina",    age: 22, salary: 290000 },
  { name: "Papp László",         age: 48, salary: 560000 },
  { name: "Farkas Judit",        age: 26, salary: 310000 },
  { name: "Simon Attila",        age: 39, salary: 480000 },
];

// ---- getAverageSalary ----
test('getAverageSalary – kórház', () => {
  const stats = new EmployeeStatistics(hospital);
  expect(stats.getAverageSalary()).toBe(734000);
});

test('getAverageSalary – IT cég', () => {
  const stats = new EmployeeStatistics(itCompany);
  expect(stats.getAverageSalary()).toBe(754000);
});

test('getAverageSalary – étterem', () => {
  const stats = new EmployeeStatistics(restaurant);
  expect(stats.getAverageSalary()).toBe(410000);
});

// ---- getMaxSalary ----
test('getMaxSalary – kórház', () => {
  const stats = new EmployeeStatistics(hospital);
  expect(stats.getMaxSalary()).toBe(1100000);
});

test('getMaxSalary – IT cég', () => {
  const stats = new EmployeeStatistics(itCompany);
  expect(stats.getMaxSalary()).toBe(980000);
});

test('getMaxSalary – étterem', () => {
  const stats = new EmployeeStatistics(restaurant);
  expect(stats.getMaxSalary()).toBe(560000);
});

// ---- getMinSalary ----
test('getMinSalary – kórház', () => {
  const stats = new EmployeeStatistics(hospital);
  expect(stats.getMinSalary()).toBe(380000);
});

test('getMinSalary – IT cég', () => {
  const stats = new EmployeeStatistics(itCompany);
  expect(stats.getMinSalary()).toBe(550000);
});

test('getMinSalary – étterem', () => {
  const stats = new EmployeeStatistics(restaurant);
  expect(stats.getMinSalary()).toBe(290000);
});

// ---- getAverageAge ----
test('getAverageAge – kórház', () => {
  const stats = new EmployeeStatistics(hospital);
  expect(stats.getAverageAge()).toBe(45);
});

test('getAverageAge – IT cég', () => {
  const stats = new EmployeeStatistics(itCompany);
  expect(stats.getAverageAge()).toBe(31.8);
});

test('getAverageAge – étterem', () => {
  const stats = new EmployeeStatistics(restaurant);
  expect(stats.getAverageAge()).toBe(33.6);
});

// ---- getHighestPaidEmployee ----
test('getHighestPaidEmployee – kórház', () => {
  const stats = new EmployeeStatistics(hospital);
  expect(stats.getHighestPaidEmployee()).toBe("Dr. Fekete Zoltán");
});

test('getHighestPaidEmployee – IT cég', () => {
  const stats = new EmployeeStatistics(itCompany);
  expect(stats.getHighestPaidEmployee()).toBe("Fehér Tamás");
});

test('getHighestPaidEmployee – étterem', () => {
  const stats = new EmployeeStatistics(restaurant);
  expect(stats.getHighestPaidEmployee()).toBe("Papp László");
});