import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  email = '';
  password = '';

  loginError = '';
  emailError = '';
  passwordError = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  login(): void {

    
    this.loginError = '';
    this.emailError = '';
    this.passwordError = '';

    
    if (!this.email) {
      this.emailError = 'Email is required.';
      return;
    }
 
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(this.email)) {
      this.emailError = 'Please enter a valid email address.';
      return;
    }

    if (!this.password) {
      this.passwordError = 'Password is required.';
      return;
    }

    

   
    this.authService.login(this.email, this.password).subscribe({

      next: (response: any) => {

        this.authService.saveToken(response.access_token);

        console.log('Login successful');

        this.router.navigate(['/dashboard']);
      },

      error: (error: any) => {

        console.error('Login failed:', error);

       
        if (error.error && error.error.detail) {

          this.loginError = error.error.detail;

        } else {

          this.loginError = 'Invalid email or password.';
        }

       
        this.cdr.detectChanges();

        console.log('Login error message:', this.loginError);
      }

    });
  }
}