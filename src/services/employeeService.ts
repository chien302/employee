import { Employee } from "../types/Employee";

const STORAGE_KEY = "employees";

export const employeeService = {
  getAllEmployees(): Employee[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error("Error loading employees from localStorage:", error);
      return [];
    }
  },

  saveAllEmployees(employees: Employee[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
    } catch (error) {
      console.error("Error saving employees to localStorage:", error);
    }
  },

  addEmployee(employee: Employee): void {
    const employees = this.getAllEmployees();
    employees.push(employee);
    this.saveAllEmployees(employees);
  },

  updateEmployee(updatedEmployee: Employee): void {
    const employees = this.getAllEmployees();
    const index = employees.findIndex((emp) => emp.id === updatedEmployee.id);
    if (index !== -1) {
      employees[index] = updatedEmployee;
      this.saveAllEmployees(employees);
    }
  },

  deleteEmployee(id: string): void {
    const employees = this.getAllEmployees();
    const filteredEmployees = employees.filter((emp) => emp.id !== id);
    this.saveAllEmployees(filteredEmployees);
  },

  getEmployeeById(id: string): Employee | undefined {
    const employees = this.getAllEmployees();
    return employees.find((emp) => emp.id === id);
  },

  generateId(): string {
    return `NV${Date.now().toString().slice(-6)}`;
  },
};
