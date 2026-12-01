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

  it('should return all four employees', () => {
    const employees = service.getEmployees();

    expect(employees.length).toBe(4);
  });

  it('should return employee by valid ID', () => {
    const employee = service.getEmployeeById(1);

    expect(employee?.name).toBe('Rahul Sharma');
  });

  it('should return undefined for invalid ID', () => {
    const employee = service.getEmployeeById(999);

    expect(employee).toBeUndefined();
  });
});