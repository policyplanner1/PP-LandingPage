// service.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {
  private baseUrl = 'https://www.policyplanner.com/HEPH/v1'; 
  // private baseUrl = 'http://localhost/hephBackend';
  constructor(private http: HttpClient) {}

  sendLoginOTP(payload: any): Observable<any> {
    console.log('Registering from service:', payload);
    return this.http.post<any>(`${this.baseUrl}/login_otp.php`, payload);
  }

  registerNewUser(data: any): Observable<any> {
    console.log('Registering from service:', data);
    return this.http.post(`${this.baseUrl}/register.php`, data);
  }

  loginUser(data: any): Observable<any> {
    console.log('Logging in from service:', data);
    return this.http.post(`${this.baseUrl}/login.php`, data);
  }

  sendOtpToEmail(emailOrPhone: string) {
    const payload = { email_or_phone: emailOrPhone };
    return this.http.post(`${this.baseUrl}/otp_send.php`, payload);
  }
  

  verifyOtpAndSetPassword(payload: { email_or_phone: string; otp: string; new_password: string }) {
    return this.http.post(`${this.baseUrl}/otp_verify.php`, payload);
  }

}
