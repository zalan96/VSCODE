class EmployeeStatistics {
  constructor(employees) {
    this.employees = employees;
  }

  getAverageSalary() {
    const total = this.employees.reduce((sum, emp) => sum + emp.salary, 0);
    return total / this.employees.length;
  }

  getMaxSalary() {
    return Math.max(...this.employees.map(emp => emp.salary));
  }

  getMinSalary() {
    return Math.min(...this.employees.map(emp => emp.salary));
  }

  getAverageAge() {
    const total = this.employees.reduce((sum, emp) => sum + emp.age, 0);
    return total / this.employees.length;
  }

  getHighestPaidEmployee() {
    return this.employees.reduce((highest, emp) =>
      emp.salary > highest.salary ? emp : highest
    ).name;
  }
}

module.exports = EmployeeStatistics;