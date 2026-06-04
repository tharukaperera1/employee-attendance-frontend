import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LeaveService {
  constructor(private http: HttpClient) {}

  apply(employeeId: number, leaveTypeId: number, data: any) {
    return this.http.post(`${environment.apiUrl}/leaves/apply/${employeeId}/${leaveTypeId}`, data);
  }

  approve(id: number) {
    return this.http.put(`${environment.apiUrl}/leaves/approve/${id}`, {});
  }

  reject(id: number) {
    return this.http.put(`${environment.apiUrl}/leaves/reject/${id}`, {});
  }

  getAll() {
    return this.http.get<any[]>(`${environment.apiUrl}/leaves`);
  }

  getTypes() {
    return this.http.get<any[]>(`${environment.apiUrl}/leaves/types`);
  }
}
