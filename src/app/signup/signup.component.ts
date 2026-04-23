import { Component, OnInit } from '@angular/core';
import { UserService } from '../user.service';
// import { Router } from 'express';
import { AbstractControl, FormsModule, NgForm, ReactiveFormsModule, ValidationErrors } from '@angular/forms';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
declare const gapi: any;
@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [RouterModule, CommonModule, ReactiveFormsModule, FormsModule,RouterLink],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent implements OnInit {





  signupModel = { name: '', email: '', password: '', mobile: '+91 ' };
  errorMessage: string = '';
  captcha: string = '';
  captchaInput: string = '';
  captchaError: boolean = false;

  constructor(private userService: UserService, private router: Router) {}

  ngOnInit(): void {
    this.generateCaptcha();
  }

  // Generate CAPTCHA
  generateCaptcha(): void {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    this.captcha = Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
    this.captchaInput = '';
    this.captchaError = false;
  }

  // Validate CAPTCHA
  validateCaptcha(): boolean {
    if (this.captchaInput !== this.captcha) {
      this.captchaError = true;
      return false;
    }
    this.captchaError = false;
    return true;
  }

  onSignupSubmit(form: NgForm) {
    if (form.valid && this.validateCaptcha()) {
      this.userService.signup(this.signupModel).subscribe({
        next: (response) => {
          console.log('Signup success:', response);
          this.router.navigate(['/login']);
        },
        error: (err) => {
          console.error('Signup failed:', err);
          this.errorMessage = err.message || 'Signup failed';
        },
      });
    } else if (!this.validateCaptcha()) {
      this.errorMessage = 'Invalid CAPTCHA. Please try again.';
    }
  }

  onEmailInput(emailField: any): void {
    this.signupModel.email = this.signupModel.email.toLowerCase();
  }

  isLowercase(email: string): boolean {
    return email === email.toLowerCase();
  }
}
