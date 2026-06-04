import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { AttendanceComponent } from './attendance';
import { AttendanceService } from '../../services/attendance';
import { EmployeeService } from '../../services/employee.service';

describe('AttendanceComponent', () => {
  let component: AttendanceComponent;
  let fixture: ComponentFixture<AttendanceComponent>;

  const mockAttendanceService = {
    getAll: () => of([]),
    checkIn: () => of({}),
    checkOut: () => of({})
  };

  const mockEmployeeService = {
    getAll: () => of({ data: [] })
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttendanceComponent],
      providers: [
        { provide: AttendanceService, useValue: mockAttendanceService },
        { provide: EmployeeService, useValue: mockEmployeeService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AttendanceComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
