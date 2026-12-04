import { Component, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NotificationService } from '../../core/services/common/notification/notification.service';
import { LoadingService } from '../../core/services/common/loading/loading.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  standalone: true,
   selector: 'app-login-page',
   imports: [ReactiveFormsModule, RouterLink],
   templateUrl: './login-page.html',
   styleUrl: './login-page.css'
})
export class LoginPage {

   private router = inject(Router);
   private snackBar = inject(MatSnackBar);
   private notificationService = inject(NotificationService);
   private loadingService = inject(LoadingService);
   private authService = inject(AuthService);

   showPassword = false;

   LoginForm = new FormGroup({
      email: new FormControl('', [
         Validators.required,
         Validators.email,
         Validators.maxLength(50),
         Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,24}$')
      ]),
      password: new FormControl('', [
         Validators.required,
         Validators.minLength(8),
         Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$')
      ])
   });

   get email_login() {
      return this.LoginForm.get('email');
   }

   get password_login() {
      return this.LoginForm.get('password');
   }

   togglePasswordVisibility() {
      this.showPassword = !this.showPassword;
   }

   goHome() {
      this.router.navigate(['/']);
   }

   LoginSubmit() {
      if (this.LoginForm.invalid) {
         this.LoginForm.markAllAsTouched();
         this.notificationService.showError('Invalid credentials!');
         return;
      }

      const { email, password } = this.LoginForm.value;

      this.loadingService.show();

      this.authService.login(email!, password!).subscribe({
         next: () => {
            this.loadingService.hide();
            this.router.navigate(['/PakClassified/user/dashboard']);
            this.snackBar.open('Login successful!', '', { duration: 5000, panelClass: ['success-snackbar'] });
         },
         error: (err: any) => {
            this.loadingService.hide();

            if (err.status === 401) {
               this.LoginForm.setErrors({ invalidCredentials: true });
               return;
            }

            this.snackBar.open('Something went wrong. Please try again.', '', {
               duration: 5000,
               panelClass: ['error-snackbar']
            });
         }
      });
   }
}