import { Component } from '@angular/core';
import { EmployeeList } from './employees/employee-list/employee-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EmployeeList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Day15 Employee Management';
}