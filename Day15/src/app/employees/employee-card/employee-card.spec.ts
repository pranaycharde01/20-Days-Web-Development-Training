import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmployeeCard } from './employee-card';

describe('EmployeeCard', () => {
  let component: EmployeeCard;
  let fixture: ComponentFixture<EmployeeCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeCard]
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeCard);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('employee', {
      id: 1,
      name: 'Rahul Sharma',
      email: 'rahul@example.com',
      designation: 'Software Developer',
      department: 'IT',
      salary: 45000
    });

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display employee name', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Rahul Sharma');
  });
});