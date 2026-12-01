import { Routes } from '@angular/router';
import { EmployeeList } from './employees/employee-list/employee-list';
import { EmployeeDetail } from './employees/employee-detail/employee-detail';
import { employeeAccessGuard } from './employees/employee-access-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'employees',
    pathMatch: 'full'
  },
  {
    path: 'employees',
    component: EmployeeList
  },
  {
    path: 'employees/:id',
    component: EmployeeDetail,
    canActivate: [employeeAccessGuard]
  },
  {
    path: '**',
    redirectTo: 'employees'
  }
];