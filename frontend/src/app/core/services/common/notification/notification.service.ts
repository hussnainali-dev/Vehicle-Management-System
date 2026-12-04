import { Component, Injectable } from '@angular/core';
import Swal from 'sweetalert2';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Callbacks } from 'jquery';

@Injectable({
  providedIn: 'root',
})

export class NotificationService {
constructor(private snackBar: MatSnackBar){

}

   showDecision(text: string, successmessage: string, callback: () => void){
       Swal.fire({
          title: 'Are you sure?',
        text: text,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes',
        cancelButtonText: 'No',
        confirmButtonColor: '#d33',
        cancelButtonColor: '#292E49',
        customClass: {
          popup: 'logoutpopup',
          title: 'logouttitle',
          confirmButton: 'confirmbutton',
          cancelButton: 'cancelbutton'
        }
       }).then((result) => {
            if(result.isConfirmed) {
              callback();
              this.snackBar.open(successmessage,"", {
              duration:5000, 
              panelClass:['success-snackbar']
             })
            }
       });
   }

  showSuccess(message:string, title:string = 'Success') {
    Swal.fire({
      title: title,
      text: message,
      icon: 'success',
      customClass: {
       popup: 'showSuccess',
       confirmButton: 'successbutton',
       title: 'successtitle'
     }
    });
  }

    showInfo(message:string, title:string = 'Information') {
    Swal.fire({
      title: title,
      text: message,
      icon: 'info',
      customClass: {
       popup: 'showinfo',
       confirmButton: 'showinfobutton',
       title: 'showinfotitle'
     }
    });
  }


    showError(message:string, title:string = 'Something Went Wrong!') {
    Swal.fire({
      title: title,
      text: message,
      icon: 'error',
      customClass: {
       popup: 'showError',
       confirmButton: 'errorbutton',
       title: 'errortitle'
     }
    });
  }
}
