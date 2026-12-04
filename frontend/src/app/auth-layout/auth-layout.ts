import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PageLoader } from '../layout/page-loader/page-loader';

@Component({
  standalone: true,
  selector: 'app-auth-layout',
  imports: [
    RouterOutlet,
    PageLoader
  ],
  templateUrl: './auth-layout.html',
  styleUrl: './auth-layout.css'
})
export class AuthLayout {

}
