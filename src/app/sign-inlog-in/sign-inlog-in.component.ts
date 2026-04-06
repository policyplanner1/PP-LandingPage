import { Component } from '@angular/core';
import { ServiceService } from '../Services/service.service';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-inlog-in',
  templateUrl: './sign-inlog-in.component.html',
  styleUrls: ['./sign-inlog-in.component.css']
})
export class SignInlogInComponent {
  step: number = 1;
  phoneNumber: string = '';
  password: string = '';
  newPassword: string = '';
  confirmPassword: string = '';
  enteredOtp: string = '';
  otp: string[] = ['', '', '', ''];
  showPassword: boolean = false;
  rememberMe: boolean = false;
  isExistingUser: boolean = false;

  constructor(private apicallService: ServiceService,private  router:Router) {}

  // Step 1: Verify Phone Number
  verifyPhone() {
    if (this.phoneNumber.trim().length === 10) {
      const payload = {
        email_or_phone: this.phoneNumber
      };

      this.apicallService.sendLoginOTP(payload).subscribe({
        next: (res) => {
          console.log('OTP Sent:', res);
          this.isExistingUser = res.is_existing;
          if (res.is_existing === false) {
            this.step = 3; // New user → OTP input
          } else {
            this.step = 2; // Existing user → Password input
          }
        },
        error: (err) => {
          console.error('OTP API Error:', err);
          alert('Failed to send OTP. Please try again.');
        }
      });
    } else {
      alert('Enter a valid 10-digit phone number.');
    }
  }

handleBack() {
  if (this.step === 1) {
    this.router.navigate(['/dummy']); // Redirect to dummy component
  } else {
    this.step = 1; // Go back to step 1
  }
}

  // Step 2: Login for existing user
  submitPassword() {
    if (!this.phoneNumber || !this.password) {
      Swal.fire('Missing Fields', 'Enter both phone number and password.', 'warning');
      return;
    }
  
    const payload = {
      email_or_phone: this.phoneNumber,
      password: this.password
    };
  
    this.apicallService.loginUser(payload).subscribe({
      next: (res) => {
        console.log('Login Success:', res);
  
        if (res.message == 'Login successful') {
          window.location.href = res.redirect_url;
        } else {
          Swal.fire('Login Failed', res.message || 'Invalid login. Please try again.', 'error');
        }
      },
      error: (err) => {
        console.error('Login Error:', err);
        Swal.fire('Server Error', 'Something went wrong while logging in.', 'error');
      }
    });
  }

  // Step 3: Handle OTP input
  onOtpInputChange() {
    this.enteredOtp = this.enteredOtp.replace(/\D/g, '').slice(0, 4);
  }

  checkOTP() {
    if (this.enteredOtp.length === 4) {
      // OTP is collected, move to set password
      this.step = 4;
    } else {
      alert('Please enter a valid 4-digit OTP.');
    }
  }

  // Step 4: Register New User
  setNewPassword() {
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;

    if (!passwordRegex.test(this.newPassword)) {
      alert('Password must be strong!');
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    const payload = {
      email_or_phone: this.phoneNumber,
      otp: this.enteredOtp,
      password: this.confirmPassword
    };

    this.apicallService.registerNewUser(payload).subscribe({
      next: (res) => {
        console.log('Registered successfully:', res);
        if (res.redirect_url) {
          window.location.href = res.redirect_url;
        } else {
          alert('Logged in successfully!');
        }
        // alert('Password created successfully! Please login.');
        // this.step = 2;
      },
      error: (err) => {
        console.error('Registration Error:', err);
        alert('Failed to create password. Try again.');
      }
    });
  }

  isPasswordValid(pwd: string): boolean {
    const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,14}$/;
    return regex.test(pwd);
  }
}
