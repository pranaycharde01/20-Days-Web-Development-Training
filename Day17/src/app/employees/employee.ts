import { Injectable } from '@angular/core';
import { Employee } from './employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private employees: Employee[] = [
    {
      id: 1,
      name: 'Rahul Sharma',
      email: 'rahul@example.com',
      designation: 'Software Developer',
      department: 'IT',
      phone: '9876543210',
      location: 'Pune'
    },
    {
      id: 2,
      name: 'Priya Patil',
      email: 'priya@example.com',
      designation: 'HR Executive',
      department: 'HR',
      phone: '9876543211',
      location: 'Mumbai'
    },
    {
      id: 3,
      name: 'Amit Verma',
      email: 'amit@example.com',
      designation: 'Data Analyst',
      department: 'Finance',
      phone: '9876543212',
      location: 'Nagpur'
    },
    {
      id: 4,
      name: 'Sneha Deshmukh',
      email: 'sneha@example.com',
      designation: 'UI/UX Designer',
      department: 'Design',
      phone: '9876543213',
      location: 'Amravati'
    }
  ];

  getEmployees(): Employee[] {
    return this.employees;
  }

  getEmployeeById(id: number): Employee | undefined {
    return this.employees.find(employee => employee.id === id);
  }
}