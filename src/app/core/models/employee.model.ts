/* ============================================================
   MODELS — TypeScript interfaces
   These define the SHAPE of our data.
   Think of them as contracts — any object of type Employee
   MUST have all these fields.
   ============================================================ */

export type Department = 'Engineering' | 'Design' | 'HR' | 'Marketing' | 'Finance' | 'Operations';
export type Status     = 'active' | 'inactive' | 'on-leave';
export type Priority   = 'low' | 'medium' | 'high';

export interface Employee {
  id:         number;
  name:       string;
  email:      string;
  phone:      string;
  department: Department;
  role:       string;
  salary:     number;
  status:     Status;
  joinDate:   string;        // ISO date string e.g. '2022-01-15'
  avatar:     string;        // initials or image URL
  skills:     string[];      // FormArray will use this
  address:    string;
  manager:    string;
}

export interface DashboardStats {
  totalEmployees: number;
  activeEmployees: number;
  departments: number;
  avgSalary: number;
  newThisMonth: number;
  onLeave: number;
}