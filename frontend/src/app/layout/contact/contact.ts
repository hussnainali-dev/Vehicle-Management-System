import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';
import { NotificationService } from '../../core/services/common/notification/notification.service';
import { LoadingService } from '../../core/services/common/loading/loading.service';

@Component({
  standalone: true,
  selector: 'app-contact',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  constructor(
    private notificationService: NotificationService,
    private loadingService: LoadingService
  ) { }

  contactform = new FormGroup({
    ContactName: new FormControl('', [
      Validators.required,
      Validators.maxLength(60),
      Validators.pattern("^[A-Za-z]+(?:[ '-][A-Za-z]+)*$")
    ]),
    ContactEmail: new FormControl('', [
      Validators.required,
      Validators.email,
      Validators.maxLength(50),
      Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,24}$")
    ]),
    ContactSubject: new FormControl('', [
      Validators.required,
      Validators.maxLength(100),
      Validators.pattern("^[A-Za-z0-9 ,.!?'&():/-]+$")
    ]),
    ContactDescription: new FormControl('', [
      Validators.required,
      Validators.maxLength(800),
      Validators.pattern("^[A-Za-z0-9\\s,.!?'\"&():;@#%/+-]+$")
    ]),
  });

  get ContactName() {
    return this.contactform.get('ContactName');
  }
  get ContactEmail() {
    return this.contactform.get('ContactEmail');
  }
  get ContactSubject() {
    return this.contactform.get('ContactSubject');
  }
  get ContactDescription() {
    return this.contactform.get('ContactDescription');
  }

  sendmessage() {
    if (this.contactform.invalid) {
      this.contactform.markAllAsTouched();
      this.notificationService.showError('Please fill in all required fields correctly.');
      return;
    }

    this.loadingService.show();

    const templateParams = {
      name: this.contactform.value.ContactName?.trim(),
      email: this.contactform.value.ContactEmail?.trim(),
      subject: this.contactform.value.ContactSubject?.trim(),
      message: this.contactform.value.ContactDescription?.trim(),
    };

    emailjs.send(
      'service_cpwpol3',
      'template_6653q3n',
      templateParams,
      'FGu7iMlWZMYeylBAW'
    )
    .then((response: EmailJSResponseStatus) => {
      console.log('SUCCESS!', response.status, response.text);
      this.loadingService.hide();
      this.notificationService.showSuccess('Message Send SUCCESS!');
      this.contactform.reset();
    })
    .catch((err) => {
      this.loadingService.hide();
      this.notificationService.showError('Failed to send message. Please try again.', err);
    });
  }

}