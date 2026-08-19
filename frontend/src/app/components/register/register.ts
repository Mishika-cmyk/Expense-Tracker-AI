import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  name = '';
  email = '';
  password = '';

  nameError = '';
  emailError = '';
  passwordError = '';
  registerError = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  register(): void {

    // Clear previous errors
    this.nameError = '';
    this.emailError = '';
    this.passwordError = '';
    this.registerError = '';

    // Name validation
    if (!this.name.trim()) {
      this.nameError = 'Name is required.';
      return;
    }

    // Email validation
    if (!this.email) {
      this.emailError = 'Email is required.';
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(this.email)) {
      this.emailError = 'Please enter a valid email address.';
      return;
    }

    // Password validation
    if (!this.password) {
      this.passwordError = 'Password is required.';
      return;
    }

    if (this.password.length < 8) {
      this.passwordError = 'Password must be at least 8 characters.';
      return;
    }

    // Registration request
    this.authService.register(
      this.name.trim(),
      this.email.trim(),
      this.password
    ).subscribe({

      next: (response) => {

        console.log('Registration successful:', response);

        this.router.navigateByUrl('/login');
      },

      error: (error) => {

        console.error('Registration failed:', error);

        if (error.error && error.error.detail) {
          this.registerError = error.error.detail;
        } else {
          this.registerError = 'Unable to create account. Please try again.';
        }
      }

    });
  }
}