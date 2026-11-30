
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
      salary: 45000
    },
    {
      id: 2,
      name: 'Priya Patil',
      email: 'priya@example.com',
      designation: 'UI/UX Designer',
      department: 'Design',
      salary: 40000
    },
    {
      id: 3,
      name: 'Amit Verma',
      email: 'amit@example.com',
      designation: 'Backend Developer',
      department: 'IT',
      salary: 50000
    },
    {
      id: 4,
      name: 'Sneha Deshmukh',
      email: 'sneha@example.com',
      designation: 'HR Executive',
      department: 'Human Resources',
      salary: 35000
    }
  ];

  getEmployees(): Employee[] {
    return this.employees;
  }
}
