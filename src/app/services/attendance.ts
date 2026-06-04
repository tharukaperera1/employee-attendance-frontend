import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AttendanceService {
  constructor(private http: HttpClient) {}

  checkIn(employeeId: number) {
    return this.http.post(`${environment.apiUrl}/attendance/checkin/${employeeId}`, {});
  }

  checkOut(attendanceId: number) {
    return this.http.post(`${environment.apiUrl}/attendance/checkout/${attendanceId}`, {});
  }

  getAll() {
    return this.http.get<any[]>(`${environment.apiUrl}/attendance`);
  }
}
