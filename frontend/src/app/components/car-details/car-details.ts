import { Component, inject, OnInit } from '@angular/core';
import { AdvertisementService } from '../../core/services/pakclassified/advertisement.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LoadingService } from '../../core/services/common/loading/loading.service';
import { AdvertisementOutput } from '../../core/models/pakclassified/advertisementoutput.modal';

@Component({
  standalone: true,
  selector: 'app-car-details',
  imports: [CommonModule],
  templateUrl: './car-details.html',
  styleUrl: './car-details.css'
})
export class CarDetails implements OnInit {

  postdetail!: AdvertisementOutput;

  constructor(
    private route: ActivatedRoute,
    private advService: AdvertisementService,
    private loadingService: LoadingService
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (Number.isInteger(id) && id > 0) this.loadPostDetail(id);
  }

  private loadPostDetail(id: number): void {
    this.loadingService.show();
    this.advService.getById(id).subscribe({
      next: (vehicle) => {
        this.postdetail = vehicle;
        this.loadingService.hide();
      },
      error: (error) => {
        this.loadingService.hide();
        console.error('Vehicle details load error:', error);
      }
    });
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
