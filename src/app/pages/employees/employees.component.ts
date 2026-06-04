import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './employees.component.html',
  styleUrl: './employees.css'
})
export class EmployeesComponent implements OnInit {

  employees: any[] = [];

  employee = {
    employeeCode: '',
    firstName: '',
    lastName: '',
    department: '',
    designation: '',
    phone: '',
    address: ''
  };

  constructor(
    private employeeService: EmployeeService
  ) {}

  ngOnInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.employeeService.getAll()
      .subscribe((data: any) => {
        this.employees = data.data;
      });
  }

  saveEmployee() {
    this.employeeService
      .save(this.employee)
      .subscribe(() => {
        this.loadEmployees();
        this.employee = {
          employeeCode: '',
          firstName: '',
          lastName: '',
          department: '',
          designation: '',
          phone: '',
          address: ''
        };
      });
  }

  deleteEmployee(id: number) {
    this.employeeService
      .delete(id)
      .subscribe(() => {
        this.loadEmployees();
      });
  }
}
