import { Component } from '@angular/core';
import { EmployeeForm } from './employees/employee-form/employee-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EmployeeForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}