import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LeaveService } from '../../services/leave.service';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-leaves',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './leaves.html',
  styleUrl: './leaves.css',
})
export class LeavesComponent implements OnInit {
  leaves: any[] = [];
  employees: any[] = [];
  leaveTypes: any[] = [];

  selectedEmployeeId: number | null = null;
  selectedLeaveTypeId: number | null = null;

  leaveRequest = {
    startDate: '',
    endDate: '',
    reason: ''
  };

  constructor(
    private leaveService: LeaveService,
    private employeeService: EmployeeService
  ) {}

  ngOnInit() {
    this.loadLeaves();
    this.loadEmployees();
    this.loadLeaveTypes();
  }

  loadLeaves() {
    this.leaveService.getAll().subscribe((res: any) => {
      this.leaves = res;
    });
  }

  loadEmployees() {
    this.employeeService.getAll().subscribe((res: any) => {
      this.employees = res.data;
    });
  }

  loadLeaveTypes() {
    this.leaveService.getTypes().subscribe((res: any) => {
      this.leaveTypes = res;
    });
  }

  submitLeave() {
    if (!this.selectedEmployeeId || !this.selectedLeaveTypeId) {
      alert('Please select employee and leave type');
      return;
    }
    this.leaveService.apply(this.selectedEmployeeId, this.selectedLeaveTypeId, this.leaveRequest).subscribe(() => {
      this.loadLeaves();
      this.leaveRequest = {
        startDate: '',
        endDate: '',
        reason: ''
      };
      this.selectedEmployeeId = null;
      this.selectedLeaveTypeId = null;
    });
  }

  approveLeave(id: number) {
    this.leaveService.approve(id).subscribe(() => {
      this.loadLeaves();
    });
  }

  rejectLeave(id: number) {
    this.leaveService.reject(id).subscribe(() => {
      this.loadLeaves();
    });
  }
}
