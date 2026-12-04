import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AdvertisementService } from '../../core/services/pakclassified/advertisement.service';
import { MatIconModule } from '@angular/material/icon';
import { LoadingService } from '../../core/services/common/loading/loading.service';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/common/notification/notification.service';
import { DatePipe, DecimalPipe } from '@angular/common';
import { AdvertisementOutput } from '../../core/models/pakclassified/advertisementoutput.modal';

@Component({
  selector: 'app-latest-post',
  standalone: true,
  imports: [
    RouterLink,
    DatePipe,
    MatIconModule
  ],
  templateUrl: './latest-post.html',
  styleUrl: './latest-post.css'
})
export class LatestPost implements OnInit {

  constructor(
    private advertisementService: AdvertisementService,
    private notificationService: NotificationService,
    public authService: AuthService
  ) { }

  loadingService = inject(LoadingService);

  Post: AdvertisementOutput[] = [];

  ngOnInit() {
    this.loadingService.show();
    this.advertisementService.getAll().subscribe({
      next: (ads) => {
        this.Post = ads;
        this.loadingService.hide();
      },
      error: (error) => {
        this.loadingService.hide();
        console.error('Error fetching vehicles', error);
      }
    });
  }

  deleteAdvertisement(id: number) {

    this.notificationService.showDecision(
      "Do you really want to delete this advertisement?",
      "Advertisement Post Deleted Successfully!",
      () => {

        this.loadingService.show();
        this.advertisementService.delete(id).subscribe({
          next: () => {
            this.Post = this.Post.filter(ad => ad.id !== id);
            this.loadingService.hide();
            console.log(`Advertisement ${id} deleted successfully`);
          },
          error: (err) => {
            this.loadingService.hide();
            console.log('Error deleting advertisement', err)
          }
        });
      }
    );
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