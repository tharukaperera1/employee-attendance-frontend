import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AttendanceService } from '../../services/attendance';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './attendance.html',
  styleUrl: './attendance.css',
})
export class AttendanceComponent implements OnInit {
  attendanceList: any[] = [];
  employees: any[] = [];
  selectedEmployeeId: number | null = null;

  constructor(
    private attendanceService: AttendanceService,
    private employeeService: EmployeeService
  ) {}

  ngOnInit() {
    this.loadAttendance();
    this.loadEmployees();
  }

  loadAttendance() {
    this.attendanceService.getAll().subscribe((res: any) => {
      this.attendanceList = res;
    });
  }

  loadEmployees() {
    this.employeeService.getAll().subscribe((res: any) => {
      this.employees = res.data;
    });
  }

  checkIn() {
    if (!this.selectedEmployeeId) {
      alert('Please select an employee first');
      return;
    }
    this.attendanceService.checkIn(this.selectedEmployeeId).subscribe(() => {
      this.loadAttendance();
      this.selectedEmployeeId = null;
    });
  }

  checkOut(attendanceId: number) {
    this.attendanceService.checkOut(attendanceId).subscribe(() => {
      this.loadAttendance();
    });
  }
}
