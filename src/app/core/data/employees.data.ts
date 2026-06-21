/* ============================================================
   DUMMY DATA — this replaces your backend for now.
   Later, you just change the service to use HttpClient
   and delete this file. Everything else stays the same.
   ============================================================ */

import { Employee } from '../models/employee.model';

export const EMPLOYEES_DATA: Employee[] = [
  {
    id: 1, name: 'Sahil Kumar', email: 'sahil.kumar@company.com',
    phone: '+91 98765 43210', department: 'Engineering', role: 'Senior Developer',
    salary: 95000, status: 'active', joinDate: '2022-01-15',
    avatar: 'SK', skills: ['Angular', 'Java', 'Spring Boot', 'TypeScript'],
    address: 'Noida, UP', manager: 'Anita Singh'
  },
  {
    id: 2, name: 'Priya Sharma', email: 'priya.sharma@company.com',
    phone: '+91 87654 32109', department: 'Design', role: 'UI/UX Designer',
    salary: 78000, status: 'active', joinDate: '2021-06-20',
    avatar: 'PS', skills: ['Figma', 'Adobe XD', 'CSS', 'Prototyping'],
    address: 'Delhi', manager: 'Raj Patel'
  },
  {
    id: 3, name: 'Raj Patel', email: 'raj.patel@company.com',
    phone: '+91 76543 21098', department: 'HR', role: 'HR Manager',
    salary: 72000, status: 'active', joinDate: '2020-03-10',
    avatar: 'RP', skills: ['Recruitment', 'Employee Relations', 'Payroll'],
    address: 'Mumbai, MH', manager: 'CEO'
  },
  {
    id: 4, name: 'Anita Singh', email: 'anita.singh@company.com',
    phone: '+91 65432 10987', department: 'Engineering', role: 'Engineering Manager',
    salary: 120000, status: 'active', joinDate: '2019-11-05',
    avatar: 'AS', skills: ['Team Leadership', 'System Design', 'Java', 'Kafka'],
    address: 'Bangalore, KA', manager: 'CEO'
  },
  {
    id: 5, name: 'Vikram Mehta', email: 'vikram.mehta@company.com',
    phone: '+91 54321 09876', department: 'Marketing', role: 'Marketing Lead',
    salary: 68000, status: 'on-leave', joinDate: '2022-08-01',
    avatar: 'VM', skills: ['SEO', 'Content Strategy', 'Analytics', 'Social Media'],
    address: 'Pune, MH', manager: 'Raj Patel'
  },
  {
    id: 6, name: 'Neha Gupta', email: 'neha.gupta@company.com',
    phone: '+91 43210 98765', department: 'Finance', role: 'Finance Analyst',
    salary: 82000, status: 'active', joinDate: '2021-12-01',
    avatar: 'NG', skills: ['Excel', 'Tally', 'Financial Modeling', 'GST'],
    address: 'Hyderabad, TS', manager: 'CEO'
  },
  {
    id: 7, name: 'Arjun Verma', email: 'arjun.verma@company.com',
    phone: '+91 32109 87654', department: 'Engineering', role: 'Junior Developer',
    salary: 55000, status: 'active', joinDate: '2023-07-01',
    avatar: 'AV', skills: ['React', 'Node.js', 'MongoDB'],
    address: 'Chennai, TN', manager: 'Sahil Kumar'
  },
  {
    id: 8, name: 'Kavita Rao', email: 'kavita.rao@company.com',
    phone: '+91 21098 76543', department: 'Operations', role: 'Operations Manager',
    salary: 88000, status: 'inactive', joinDate: '2020-05-15',
    avatar: 'KR', skills: ['Process Optimization', 'Project Management', 'Excel'],
    address: 'Kolkata, WB', manager: 'CEO'
  }
];