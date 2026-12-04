import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AdvertisementCategoryService } from '../../core/services/pakclassified/advertisementcategory.service';
import { AdvertisementService } from '../../core/services/pakclassified/advertisement.service';
import { AdvertisementCategory } from '../../core/models/pakclassified/advertisementcategories.modal';
import { AdvertisementOutput } from '../../core/models/pakclassified/advertisementoutput.modal';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/common/notification/notification.service';
import { LoadingService } from '../../core/services/common/loading/loading.service';

@Component({
  standalone: true,
  selector: 'app-sub-categories',
  imports: [CommonModule, RouterLink],
  templateUrl: './sub-categories.html',
  styleUrl: './sub-categories.css'
})
export class SubCategories implements OnInit {
  constructor(
    private route: ActivatedRoute,
    private categoryService: AdvertisementCategoryService,
    private advertisementService: AdvertisementService,
    private notificationService: NotificationService,
    private loadingService: LoadingService,
    public authService: AuthService
  ) { }

  advertiseSubCate: AdvertisementOutput[] = [];
  selectedCategory = '';

  ngOnInit(): void {
    const categoryId = Number(this.route.snapshot.paramMap.get('id'));
    if (!Number.isInteger(categoryId) || categoryId <= 0) return;

    this.loadingService.show();
    this.categoryService.getById(categoryId).subscribe({
      next: (category: AdvertisementCategory) => {
        this.selectedCategory = category.name;
        this.advertisementService.searchByQuery(undefined, categoryId).subscribe({
          next: vehicles => {
            this.advertiseSubCate = vehicles;
            this.loadingService.hide();
          },
          error: error => {
            this.loadingService.hide();
            console.error('Error loading vehicles for category:', error);
          }
        });
      },
      error: error => {
        this.loadingService.hide();
        console.error('Error loading category:', error);
      }
    });
  }

  deleteCarBrandCategory(id: number): void {
    this.notificationService.showDecision(
      'Do you really want to delete this vehicle listing?',
      'Vehicle listing deleted successfully!',
      () => {
        this.loadingService.show();
        this.advertisementService.delete(id).subscribe({
          next: () => {
            this.advertiseSubCate = this.advertiseSubCate.filter(vehicle => vehicle.id !== id);
            this.loadingService.hide();
          },
          error: error => {
            this.loadingService.hide();
            console.error('Error deleting vehicle listing:', error);
            this.notificationService.showError('Unable to delete this vehicle listing.');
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
    }
    if (absValue >= 100000) {
      const lakhs = absValue / 100000;
      return `PKR ${lakhs % 1 === 0 ? lakhs.toFixed(0) : lakhs.toFixed(2)} Lakh`;
    }
    if (absValue >= 1000) {
      const thousands = absValue / 1000;
      return `PKR ${thousands % 1 === 0 ? thousands.toFixed(0) : thousands.toFixed(2)} Thousand`;
    }
    return `PKR ${absValue.toFixed(0)}`;
  }
}
