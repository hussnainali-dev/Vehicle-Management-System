import { Component, inject } from '@angular/core';
import { UserService } from '../../core/services/user/user.service';
import { RoleService } from '../../core/services/user/role.service';
import { User } from '../../core/models/user/user.modal';
import { Role } from '../../core/models/user/role.modal';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NotificationService } from '../../core/services/common/notification/notification.service';
import { LoadingService } from '../../core/services/common/loading/loading.service';

declare global {
  interface Window {
    bootstrap: any;
  }
}
export {};


@Component({
  standalone: true,
  selector: 'app-edituser-modal',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edituser-modal.html',
  styleUrl: './edituser-modal.css'
})

export class EdituserModal {

  // Snackbar for notifications
  constructor(private snackBar: MatSnackBar) { }

  // Dependency Injection
  userService = inject(UserService);
  roleservice = inject(RoleService);
  notificationService = inject(NotificationService);
  loadingService = inject(LoadingService);

  users: User[] = [];
  roles: Role[] = [];
  userIdToEdit!: number;

  // Sign Up Form Function 

  EditUserForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.maxLength(25), Validators.nullValidator, Validators.pattern("^[A-Za-z]+(?:[ '-][A-Za-z]+)*$")]),
    email: new FormControl('', [Validators.required, Validators.nullValidator, Validators.email, Validators.maxLength(100), Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,24}$")]),
    password: new FormControl('', [Validators.required, Validators.nullValidator, Validators.minLength(8), Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$')]),
    securityQuestion: new FormControl('', [Validators.required, Validators.maxLength(100), Validators.nullValidator, Validators.pattern("^[A-Za-z0-9 ,.!?'\r\n-]+$")]),
    securityAnswer: new FormControl('', [Validators.required, Validators.nullValidator, Validators.maxLength(100), Validators.pattern("^[A-Za-z0-9 ,.!?'\r\n-]+$")]),
    roleId: new FormControl('', [Validators.required, Validators.nullValidator]),
    dateOfBirth: new FormControl('', [Validators.required, Validators.nullValidator, Validators.pattern("^(\\d{4})-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$")]),
    contactNumber: new FormControl('', [Validators.required, Validators.nullValidator]),
    image: new FormControl('', [Validators.required, Validators.nullValidator])
  });

  get edituser_name() {
    return this.EditUserForm.get('name');
  }
  get edituser_email() {
    return this.EditUserForm.get('email');
  }
  get edituser_password() {
    return this.EditUserForm.get('password');
  }
  get edituser_securityquestion() {
    return this.EditUserForm.get('securityQuestion');
  }
  get edituser_securityanswer() {
    return this.EditUserForm.get('securityAnswer');
  }
  get edituser_roleid() {
    return this.EditUserForm.get('roleId');
  }
  get edituser_dateofbirth() {
    return this.EditUserForm.get('dateOfBirth');
  }
  get edituser_contactnumber() {
    return this.EditUserForm.get('contactNumber');
  }
  get edituser_image() {
    return this.EditUserForm.get('image');
  }


  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64String = reader.result as string;
        this.EditUserForm.get('image')?.setValue(base64String);
      };
      reader.readAsDataURL(file); // file ko base64 string me convert karega
    }
  }

  ngOnInit() {

    this.loadingService.show();

    this.roleservice.getAll().subscribe({
      next: (data) => {
        console.log(data);
        this.roles = data;
        this.loadingService.hide();
      },
      error: (err) => {
        console.log(err);
        this.loadingService.hide();
      }
    });
  }

  loadUserData(user: User){
      this.userIdToEdit = user.id;

      this.EditUserForm.patchValue({
        name: user.name,
        email: user.email,
        password: '',
        securityQuestion: user.securityQuestion,
        securityAnswer: user.securityAnswer,
        roleId: user.roleId.toString(),
        dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
        contactNumber: user.contactNumber,
        image: user.image
      });
  }

  edituserSubmit() {
    this.loadingService.show();

    console.log("Form Value:", this.EditUserForm.getRawValue());

    if (!this.EditUserForm.valid) {
      this.closeModal();
      this.EditUserForm.reset();
      this.loadingService.hide();
      this.notificationService.showError("Please fill all required fields correctly.");
      return;
    }

    if (this.EditUserForm.valid) {
      const rawData = this.EditUserForm.getRawValue();
      const selectedRoleId = Number(rawData.roleId);

      // Selected role find karein
      const selectedRole = this.roles.find(role => role.id === selectedRoleId);

      if (!selectedRole) {
        this.snackBar.open("Please select a valid role", "", {
          duration: 5000,
          panelClass: ['error-snackbar']
        });
        return;
      }

      const userForUpdate: any = {
        Id: this.userIdToEdit,
        Name: rawData.name || '',
        Email: rawData.email || '',
        Password: rawData.password || '',
        SecurityQuestion: rawData.securityQuestion || '',
        SecurityAnswer: rawData.securityAnswer || '',
        RoleId: selectedRoleId,  //  Yeh save hogi database mein
        Role: selectedRole,      //  Yeh validation ke liye chahiye
        DateOfBirth: rawData.dateOfBirth ? new Date(rawData.dateOfBirth).toISOString() : new Date().toISOString(),
        ContactNumber: rawData.contactNumber || '',
        Image: rawData.image || ''
      };

      console.log("User Object for Update:", userForUpdate);

      this.userService.update(this.userIdToEdit, userForUpdate).subscribe({
        next: (data) => {
          console.log("Updated:", data);
          this.loadingService.hide();
          
          this.notificationService.showSuccess("User Information Updated successfully!");
          this.EditUserForm.reset();
          this.closeModal();
        },
        error: (err) => {
          console.error("Backend Error:", err);
          this.loadingService.hide();

          // Specific error messages show karein
          if (err.error?.errors) {
            const allErrors = Object.entries(err.error.errors).flatMap(([field, errors]) =>
              Array.isArray(errors) ? errors.map(error => `${field}: ${error}`) : [`${field}: ${errors}`]
            );

            allErrors.forEach(error => {
              this.snackBar.open(error, "", {
                duration: 5000,
                panelClass: ['error-snackbar']
              });
            });
          }
        }
      });
    }
  }

   openModal() {
      const modalElement = document.getElementById('EditUserModal');
      if (modalElement) {
         let modalInstance = window.bootstrap.Modal.getInstance(modalElement);
         if (!modalInstance) {
            modalInstance = new window.bootstrap.Modal(modalElement);
         }
         modalInstance.show();
      }
   }


  closeModal() {
  const modalElement = document.getElementById('EditUserModal');
   if (modalElement) {
         const modalInstance = window.bootstrap.Modal.getInstance(modalElement);
         modalInstance?.hide();
  }
}

}
