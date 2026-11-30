import { TestBed } from '@angular/core/testing';
import { EmployeeService } from './employee';

describe('EmployeeService', () => {
  let service: EmployeeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EmployeeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return the employee list', () => {
    const employees = service.getEmployees();

    expect(employees.length).toBe(4);
    expect(employees[0].name).toBe('Rahul Sharma');
  });
});