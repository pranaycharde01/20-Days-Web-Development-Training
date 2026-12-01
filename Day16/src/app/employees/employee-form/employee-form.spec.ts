
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { of, throwError } from 'rxjs';

import { EmployeeForm } from './employee-form';
import { EmployeeService } from '../employee';

describe('EmployeeForm', () => {
  let component: EmployeeForm;
  let fixture: ComponentFixture<EmployeeForm>;
  let employeeService: { addEmployee: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    employeeService = {
      addEmployee: vi.fn()
    };

    await TestBed.configureTestingModule({
      imports: [EmployeeForm],
      providers: [
        {
          provide: EmployeeService,
          useValue: employeeService
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should have an invalid form initially', () => {
    expect(component.employeeForm.invalid).toBe(true);
  });

  it('should require all fields', () => {
    expect(component.employeeForm.get('name')?.hasError('required')).toBe(true);
    expect(component.employeeForm.get('email')?.hasError('required')).toBe(true);
    expect(component.employeeForm.get('designation')?.hasError('required')).toBe(true);
    expect(component.employeeForm.get('department')?.hasError('required')).toBe(true);
  });

  it('should reject names shorter than 3 characters', () => {
    component.employeeForm.get('name')?.setValue('Al');

    expect(component.employeeForm.get('name')?.hasError('minlength')).toBe(true);
  });

  it('should reject invalid email addresses', () => {
    component.employeeForm.get('email')?.setValue('invalid-email');

    expect(component.employeeForm.get('email')?.hasError('email')).toBe(true);
  });

  it('should not submit an invalid form', () => {
    component.onSubmit();

    expect(employeeService.addEmployee).not.toHaveBeenCalled();
  });

  it('should submit a valid form successfully', () => {
    employeeService.addEmployee.mockReturnValue(of({
      id: 1,
      name: 'Rahul Sharma',
      email: 'rahul@example.com',
      designation: 'Software Developer',
      department: 'IT'
    }));

    component.employeeForm.setValue({
      name: 'Rahul Sharma',
      email: 'rahul@example.com',
      designation: 'Software Developer',
      department: 'IT'
    });

    component.onSubmit();

    expect(employeeService.addEmployee).toHaveBeenCalled();
    expect(component.successMessage).toBe('Employee registered successfully!');
    expect(component.loading).toBe(false);
    expect(component.employeeForm.get('name')?.value).toBeNull();
  });

  it('should show an error when API submission fails', () => {
    employeeService.addEmployee.mockReturnValue(
      throwError(() => new Error('API failed'))
    );

    component.employeeForm.setValue({
      name: 'Rahul Sharma',
      email: 'rahul@example.com',
      designation: 'Software Developer',
      department: 'IT'
    });

    component.onSubmit();

    expect(component.errorMessage).toBe(
      'Something went wrong. Please try again.'
    );
    expect(component.loading).toBe(false);
    expect(component.employeeForm.get('name')?.value).toBe('Rahul Sharma');
  });
});

