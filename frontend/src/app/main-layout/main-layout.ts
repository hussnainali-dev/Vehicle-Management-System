import { Component } from '@angular/core';
import { Navbar } from '../shared/navbar/navbar';
import { RouterOutlet } from '@angular/router';
import { Footer } from '../shared/footer/footer';
import { PageLoader } from '../layout/page-loader/page-loader';
import { WelcomePopup } from '../layout/welcome-popup/welcome-popup';

@Component({
  standalone: true,
  selector: 'app-main-layout',
  imports: [
     Navbar,
    RouterOutlet,
    Footer,
    PageLoader,
    WelcomePopup
  ],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css'
})
export class MainLayout {

}
