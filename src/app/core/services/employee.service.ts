import { computed, Injectable, signal } from '@angular/core';
import { EMPLOYEES_DATA } from '../data/employees.data';
import { DashboardStats, Employee } from '../models/employee.model';
import { BehaviorSubject, delay, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {

    private employeeSubject = new BehaviorSubject<Employee[]>(EMPLOYEES_DATA);
    employee$ = this.employeeSubject.asObservable();
    selectedEmployee = signal<Employee | null>(null);

    selectedEmployeeName = computed(() => this.selectedEmployee()?.name || 'None');

    private nextId = EMPLOYEES_DATA.length + 1;

    getAll(): Observable<Employee[]> {
        return this.employee$;
    }

    getById(id: number): Observable<Employee | undefined> {
        const employee = this.employeeSubject.getValue().find(emp => emp.id === id);
        return new Observable(observer => {
            observer.next(employee);
            observer.complete();
        });
    }

    create(employee: Omit<Employee, 'id'>): Observable<Employee> {
        const newEmployee: Employee = { ...employee, id: this.nextId++ };
        const updatedEmployees = [...this.employeeSubject.getValue(), newEmployee];
        this.employeeSubject.next(updatedEmployees);
        return new Observable(observer => {
            observer.next(newEmployee);
            observer.complete();
        });
    }

    update(id: number, updatedData: Partial<Employee>): Observable<void> {
        const employees = this.employeeSubject.getValue();
        const index = employees.findIndex(emp => emp.id === id);
        if (index !== -1) {
            const updatedEmployee = { ...employees[index], ...updatedData };
            employees[index] = updatedEmployee;
            this.employeeSubject.next([...employees]);
        }
        return new Observable(observer => {
            observer.next();
            observer.complete();
        });
    }

    delete(id: number): Observable<void> {
        const updatedEmployees = this.employeeSubject.getValue().filter(emp => emp.id !== id);
        this.employeeSubject.next(updatedEmployees);
        return new Observable(observer => {
            observer.next();
            observer.complete();
        });
    }

    search(term: string): Observable<Employee[]> {
        const lowerTerm = term.toLowerCase();
        const filteredEmployees = this.employeeSubject.getValue().filter(emp =>
            emp.name.toLowerCase().includes(lowerTerm) ||
            emp.email.toLowerCase().includes(lowerTerm) ||
            emp.department.toLowerCase().includes(lowerTerm) ||
            emp.role.toLowerCase().includes(lowerTerm)
        );
        return new Observable(observer => {
            observer.next(filteredEmployees);
            observer.complete();
        });
    }

    getDashboardStats(): Observable<DashboardStats> {
        const employees = this.employeeSubject.getValue();
        const totalEmployees = employees.length;
        const activeEmployees = employees.filter(emp => emp.status === 'active').length;
        const departments = new Set(employees.map(emp => emp.department)).size;
        const avgSalary = totalEmployees > 0 ? employees.reduce((sum, emp) => sum + emp.salary, 0) / totalEmployees : 0;
        const newThisMonth = employees.filter(emp => {
            const joinDate = new Date(emp.joinDate);
            const now = new Date();
            return joinDate.getFullYear() === now.getFullYear() && joinDate.getMonth() === now.getMonth();
        }).length;
        const onLeave = employees.filter(emp => emp.status === 'on-leave').length;

        const stats: DashboardStats = {
            totalEmployees,
            activeEmployees,
            departments,
            avgSalary,
            newThisMonth,
            onLeave
        };

        return of(stats).pipe(delay(500)); 
    
  }
  
  getByDepartment(): Observable<{ dept: string; count: number }[]> {
    const employees = this.employeeSubject.getValue();
    const departmentCounts: { [key: string]: number } = {};

    employees.forEach(emp => {
      if (departmentCounts[emp.department]) {
        departmentCounts[emp.department]++;
      } else {
        departmentCounts[emp.department] = 1;
      }
    });

    const result = Object.keys(departmentCounts).map(dept => ({
      dept,
      count: departmentCounts[dept]
    }));

    return of(result).pipe(delay(500));
    
  }


}
