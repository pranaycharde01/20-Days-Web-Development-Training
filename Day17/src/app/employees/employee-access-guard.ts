import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { EmployeeService } from './employee';

export const employeeAccessGuard: CanActivateFn = (route, state) => {
  const employeeService = inject(EmployeeService);
  const router = inject(Router);

  const id = Number(route.paramMap.get('id'));

  if (employeeService.getEmployeeById(id)) {
    return true;
  }

  return router.createUrlTree(['/employees']);
};