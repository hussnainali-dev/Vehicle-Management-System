import { Component, inject, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../core/services/user/user.service';
import { RoleService } from '../../core/services/user/role.service';
import { Role } from '../../core/models/user/role.modal';
import { NotificationService } from '../../core/services/common/notification/notification.service';
import { AuthService } from '../../core/services/auth.service';
import { LoadingService } from '../../core/services/common/loading/loading.service';

const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

export function dateOfBirthRangeValidity(control: AbstractControl): ValidationErrors | null {
   const birthValue = control.value;
   if (!birthValue) return null;

   const birthDate = new Date(birthValue);
   const today = new Date();

   if (birthDate > today) {
      return { dateOfBirthValidity: true };
   }

   return null;
}

@Component({
  standalone: true,
   selector: 'app-signup-page',
   imports: [ReactiveFormsModule, RouterLink],
   templateUrl: './signup-page.html',
   styleUrl: './signup-page.css'
})
export class SignupPage implements OnInit {

   private router = inject(Router);
   private snackBar = inject(MatSnackBar);
   private userService = inject(UserService);
   private roleService = inject(RoleService);
   private notificationService = inject(NotificationService);
   private loadingService = inject(LoadingService);
   private authService = inject(AuthService);

   showPassword = false;
   roles: Role[] = [];
   today = new Date().toISOString().split('T')[0];

   SignUpForm = new FormGroup({
      name: new FormControl('', [
         Validators.required,
         Validators.maxLength(25),
         Validators.pattern("^[A-Za-z]+(?:[ '-][A-Za-z]+)*$")
      ]),
      email: new FormControl('', [
         Validators.required,
         Validators.email,
         Validators.maxLength(100),
         Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,24}$')
      ]),
      password: new FormControl('', [
         Validators.required,
         Validators.minLength(8),
         Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$')
      ]),
      securityQuestion: new FormControl('', [
         Validators.required,
         Validators.maxLength(100),
         Validators.pattern("^[A-Za-z0-9 ,.!?'-]+$")
      ]),
      securityAnswer: new FormControl('', [
         Validators.required,
         Validators.maxLength(100),
         Validators.pattern("^[A-Za-z0-9 ,.!?'-]+$")
      ]),
      roleId: new FormControl<number | null>(null, [Validators.required]),
      dateOfBirth: new FormControl('', [Validators.required, dateOfBirthRangeValidity]),
      contactNumber: new FormControl('', [
         Validators.required,
         Validators.pattern(/^(?:\+92|0)?3[0-9]{9}$/)
      ]),
      image: new FormControl('', [Validators.required]),
      terms: new FormControl(false, [Validators.requiredTrue])
   });

   get name_signup() {
      return this.SignUpForm.get('name');
   }

   get email_signup() {
      return this.SignUpForm.get('email');
   }

   get password_signup() {
      return this.SignUpForm.get('password');
   }

   get securityquestion_signup() {
      return this.SignUpForm.get('securityQuestion');
   }

   get securityanswer_signup() {
      return this.SignUpForm.get('securityAnswer');
   }

   get roleid_signup() {
      return this.SignUpForm.get('roleId');
   }

   get dateofbirth_signup() {
      return this.SignUpForm.get('dateOfBirth');
   }

   get contactnumber_signup() {
      return this.SignUpForm.get('contactNumber');
   }

   get image_signup() {
      return this.SignUpForm.get('image');
   }

   get terms_signup() {
      return this.SignUpForm.get('terms');
   }

   get availableRoles(): Role[] {
      return this.roles.filter(role => role.name !== 'Admin' || this.authService.isAdmin());
   }

   isInvalid(control: AbstractControl | null): boolean {
      return !!control && control.invalid && (control.dirty || control.touched);
   }

   togglePasswordVisibility() {
      this.showPassword = !this.showPassword;
   }

   goHome() {
      this.router.navigate(['/']);
   }

   ngOnInit() {
      this.loadingService.show();

      this.roleService.getAll().subscribe({
         next: (data) => {
            this.roles = data.map((ur: any) => ({
               id: ur.id,
               name: ur.name,
               rank: ur.rank
            }));
            this.loadingService.hide();
         },
         error: (err) => {
            this.loadingService.hide();
            console.error(err);
         }
      });
   }

   onFileSelected(event: Event) {
      const input = event.target as HTMLInputElement;
      const file = input.files?.[0];
      const control = this.SignUpForm.get('image');

      control?.markAsTouched();
      control?.markAsDirty();

      if (!file) {
         control?.setValue('');
         return;
      }

      if (!file.type.startsWith('image/')) {
         control?.setValue('');
         control?.setErrors({ invalidImage: true });
         input.value = '';
         return;
      }

      if (file.size > MAX_IMAGE_BYTES) {
         control?.setValue('');
         control?.setErrors({ imageTooLarge: true });
         input.value = '';
         return;
      }

      const reader = new FileReader();
      reader.onload = () => control?.setValue(reader.result as string);
      reader.readAsDataURL(file);
   }

   signupSubmit() {
      if (this.SignUpForm.invalid) {
         this.SignUpForm.markAllAsTouched();
         this.notificationService.showError('Please fill all required fields correctly.');
         return;
      }

      const rawData = this.SignUpForm.getRawValue();
      const selectedRoleId = Number(rawData.roleId);
      const selectedRole = this.roles.find(role => role.id === selectedRoleId);

      if (!selectedRole) {
         this.snackBar.open('Please select a valid role.', '', {
            duration: 5000,
            panelClass: ['error-snackbar']
         });
         return;
      }

      const user = {
         id: 0,
         name: rawData.name || '',
         email: rawData.email || '',
         password: rawData.password || '',
         securityQuestion: rawData.securityQuestion || '',
         securityAnswer: rawData.securityAnswer || '',
         roleId: selectedRoleId,
         role: selectedRole,
         dateOfBirth: rawData.dateOfBirth ? new Date(rawData.dateOfBirth).toISOString() : new Date().toISOString(),
         contactNumber: rawData.contactNumber || '',
         image: rawData.image || ''
      };

      this.loadingService.show();

      this.userService.create(user).subscribe({
         next: () => {
            this.loadingService.hide();
            this.router.navigate(['/PakClassified/login/form']);
            this.notificationService.showSuccess('User registered successfully! Please sign in to continue.');
            this.SignUpForm.reset();
         },
         error: (err) => {
            this.loadingService.hide();
            console.error('Backend Error:', err);

            if (err.status === 401) {
               this.SignUpForm.setErrors({ invalidsignupform: true });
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