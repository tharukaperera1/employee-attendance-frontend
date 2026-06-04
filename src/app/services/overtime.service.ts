import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OvertimeService {
  constructor(private http: HttpClient) {}

  request(employeeId: number, data: any) {
    return this.http.post(`${environment.apiUrl}/overtime/request/${employeeId}`, data);
  }

  approve(id: number) {
    return this.http.put(`${environment.apiUrl}/overtime/approve/${id}`, {});
  }

  reject(id: number) {
    return this.http.put(`${environment.apiUrl}/overtime/reject/${id}`, {});
  }

  getAll() {
    return this.http.get<any[]>(`${environment.apiUrl}/overtime`);
  }

  getEmployeeOvertime(employeeId: number) {
    return this.http.get<any[]>(`${environment.apiUrl}/overtime/employee/${employeeId}`);
  }

  getTotalHours(employeeId: number) {
    return this.http.get<number>(`${environment.apiUrl}/overtime/total/${employeeId}`);
  }
}
