import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EmployeeList } from './employee-list';

describe('EmployeeList', () => {
  let component: EmployeeList;
  let fixture: ComponentFixture<EmployeeList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeList],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeList);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display all four employees', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const employeeCards = compiled.querySelectorAll('.employee-card');

    expect(employeeCards.length).toBe(4);
  });

  it('should display the employee directory heading', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent)
      .toContain('Employee Directory');
  });

  it('should provide correct detail links for employees', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const links = compiled.querySelectorAll('.details-link');

    expect(links.length).toBe(4);
    expect(links[0].getAttribute('href')).toBe('/employees/1');
  });
});