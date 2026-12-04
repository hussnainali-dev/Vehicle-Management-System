
import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-privacy-policy',
  imports: [],
  templateUrl: './privacy-policy.html',
  styleUrl: './privacy-policy.css'
})
export class PrivacyPolicy {

  currentYear = new Date().getFullYear();
  lastUpdated = new Date('2025-09-25'); // update this date as needed

}
