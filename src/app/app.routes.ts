import { Routes } from '@angular/router';

import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { EmployeesComponent } from './pages/employees/employees.component';
import { AttendanceComponent } from './pages/attendance/attendance';
import { LeavesComponent } from './pages/leaves/leaves';
import { OvertimeComponent } from './pages/overtime/overtime';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'employees', component: EmployeesComponent },
  { path: 'attendance', component: AttendanceComponent },
  { path: 'leaves', component: LeavesComponent },
  { path: 'overtime', component: OvertimeComponent }
];
