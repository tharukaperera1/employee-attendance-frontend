import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OvertimeService } from '../../services/overtime.service';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-overtime',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './overtime.html',
  styleUrl: './overtime.css',
})
export class OvertimeComponent implements OnInit {
  overtimeList: any[] = [];
  employees: any[] = [];
  selectedEmployeeId: number | null = null;

  overtimeRequest = {
    requestDate: '',
    hours: 0,
    reason: ''
  };

  constructor(
    private overtimeService: OvertimeService,
    private employeeService: EmployeeService
  ) {}

  ngOnInit() {
    this.loadOvertime();
    this.loadEmployees();
  }

  loadOvertime() {
    this.overtimeService.getAll().subscribe((res: any) => {
      this.overtimeList = res;
    });
  }

  loadEmployees() {
    this.employeeService.getAll().subscribe((res: any) => {
      this.employees = res.data;
    });
  }

  submitRequest() {
    if (!this.selectedEmployeeId) {
      alert('Please select an employee');
      return;
    }
    this.overtimeService.request(this.selectedEmployeeId, this.overtimeRequest).subscribe(() => {
      this.loadOvertime();
      this.overtimeRequest = {
        requestDate: '',
        hours: 0,
        reason: ''
      };
      this.selectedEmployeeId = null;
    });
  }

  approveRequest(id: number) {
    this.overtimeService.approve(id).subscribe(() => {
      this.loadOvertime();
    });
  }

  rejectRequest(id: number) {
    this.overtimeService.reject(id).subscribe(() => {
      this.loadOvertime();
    });
  }
}
