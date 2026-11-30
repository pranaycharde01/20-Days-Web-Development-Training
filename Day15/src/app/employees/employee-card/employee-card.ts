
import { Component, Input } from '@angular/core';
import { Employee } from '../employee.model';

@Component({
  selector: 'app-employee-card',
  standalone: true,
  imports: [],
  templateUrl: './employee-card.html',
  styleUrl: './employee-card.css'
})
export class EmployeeCard {
  @Input() employee!: Employee;
}
