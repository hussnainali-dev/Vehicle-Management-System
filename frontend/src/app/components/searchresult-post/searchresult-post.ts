import { DatePipe} from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { Router} from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-searchresult-post',
  imports: [DatePipe],
  templateUrl: './searchresult-post.html',
  styleUrl: './searchresult-post.css'
})
export class SearchresultPost {

  advertisementImage = input.required<string>();
  advertisementName = input.required<string>();
  advertisementStatus = input.required<string>();
  advertisementType = input.required<string>();
  advertisementCondition = input.required<string>();
  advertisementId = input.required<number>();
  advertisementPrice = input.required<number>();
  advertisementCategoryName = input.required<string>();
  advertisementCreatedDate = input.required<string>();
  advertisementCityAreaName = input.required<string>();
  advertisementCityName = input.required<string>();

  router = inject(Router);
  onClick() {
    this.router.navigate(['PakClassified/search','details','advertisement','result', this.advertisementId()]);
  }

  formatPakistaniCurrency(value: number): string {
  if (!value || isNaN(value)) return 'PKR 0';
  
  const absValue = Math.abs(value);
  
  if (absValue >= 10000000) {
    const crores = absValue / 10000000;
    return `PKR ${crores % 1 === 0 ? crores.toFixed(0) : crores.toFixed(2)} Crore`;
  } else if (absValue >= 100000) {
    const lakhs = absValue / 100000;
    return `PKR ${lakhs % 1 === 0 ? lakhs.toFixed(0) : lakhs.toFixed(2)} Lakh`;
  } else if (absValue >= 1000) {
    const thousands = absValue / 1000;
    return `PKR ${thousands % 1 === 0 ? thousands.toFixed(0) : thousands.toFixed(2)} Thousand`;
  }
  
  return `PKR ${absValue.toFixed(0)}`;
}

}
