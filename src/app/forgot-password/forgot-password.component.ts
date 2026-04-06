import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ServiceService } from '../Services/service.service';


@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent implements OnInit {
  step: number = 1;
  email_or_phone: string = '';
  otp: string[] = ['', '', '', ''];
  newPassword: string = '';
  confirmPassword: string = '';
  countdown: number = 30;
  interval: any;

  constructor(private router: Router, private authService: ServiceService) {}

  ngOnInit(): void {}

  sendOTP() {
    if (!this.email_or_phone || this.email_or_phone.length < 10) {
      alert("Please enter a valid phone number");
      return;
    }
  
    const payload = this.email_or_phone;
  
    this.authService.sendOtpToEmail(payload).subscribe({
      next: (res) => {
        console.log('OTP sent:', res);
        this.otp = ['', '', '', ''];
        this.step = 2;
        this.startCountdown();
      },
      error: (err) => {
        console.error('Failed to send OTP:', err);
        alert('Something went wrong while sending OTP.');
      }
    });
  }
  

  moveToNext(event: any, nextBox: any) {
    if (event.target.value.length === 1 && nextBox) {
      nextBox.focus();
    }
  }

  verifyOtp() {
    const enteredOtp = this.otp.join('');
  
    if (enteredOtp.length !== 4) {
      alert('Please enter the full 4-digit OTP.');
      return;
    }
  
    // Store OTP in state for use in resetPassword()
    this.otp = enteredOtp.split('');
    this.step = 3;
  }
  
  resendOtp() {
    this.sendOTP(); // Reuse same method
  }

  startCountdown() {
    this.countdown = 30;
    clearInterval(this.interval);
    this.interval = setInterval(() => {
      this.countdown--;
      if (this.countdown <= 0) {
        clearInterval(this.interval);
      }
    }, 1000);
  }

  resetPassword() {
    if (!this.newPassword || !this.confirmPassword) {
      alert("Both fields are required");
      return;
    }
  
    if (this.newPassword !== this.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
  
    const payload = {
      email_or_phone: this.email_or_phone,
      otp: this.otp.join(''),
      new_password: this.newPassword
    };
  
    this.authService.verifyOtpAndSetPassword(payload).subscribe({
      next: (res) => {
        console.log('Password updated:', res);
        this.step = 4;
      },
      error: (err) => {
        console.error('Failed to reset password:', err);
        alert('Something went wrong while resetting password.');
      }
    });
  }
  

  redirectToLogin() {
    this.router.navigate(['/login']);
 
  }

  goBack() {
    if (this.step > 1) {
      this.step--;
    }
  }
  
}
