import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { AdvertisementCategoryService } from '../../core/services/pakclassified/advertisementcategory.service';
import { AdvertisementService } from '../../core/services/pakclassified/advertisement.service';
import { AdvertisementCategory } from '../../core/models/pakclassified/advertisementcategories.modal';
import { AdvertisementOutput } from '../../core/models/pakclassified/advertisementoutput.modal';
import { LoadingService } from '../../core/services/common/loading/loading.service';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/common/notification/notification.service';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  standalone: true,
  selector: 'app-categories',
  imports: [RouterLink, MatButtonModule, MatTooltipModule],
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories implements OnInit {
  constructor(
    public authService: AuthService,
    private categoryService: AdvertisementCategoryService,
    private advertisementService: AdvertisementService,
    private notificationService: NotificationService,
    private loadingService: LoadingService
  ) { }

  category: AdvertisementCategory[] = [];
  subCategoryCounts: { [key: number]: AdvertisementOutput[] } = {};
  loadError = false;

  ngOnInit(): void {
    this.loadingService.show();
    forkJoin({
      categories: this.categoryService.getAll(),
      vehicles: this.advertisementService.getAll()
    }).subscribe({
      next: ({ categories, vehicles }) => {
        this.category = categories;
        this.subCategoryCounts = vehicles.reduce((counts, vehicle) => {
          if (vehicle.categoryId) {
            counts[vehicle.categoryId] ??= [];
            counts[vehicle.categoryId].push(vehicle);
          }
          return counts;
        }, {} as { [key: number]: AdvertisementOutput[] });
        this.loadingService.hide();
      },
      error: error => {
        this.loadingService.hide();
        this.loadError = true;
        console.error('Error loading vehicle categories:', error);
      }
    });
  }

  deleteCarBrandCategory(id: number): void {
    this.notificationService.showDecision(
      'Do you really want to delete this vehicle category?',
      'Vehicle category deleted successfully!',
      () => {
        this.loadingService.show();
        this.categoryService.delete(id).subscribe({
          next: () => {
            this.category = this.category.filter(category => category.id !== id);
            this.loadingService.hide();
          },
          error: error => {
            this.loadingService.hide();
            console.error('Error deleting vehicle category:', error);
            this.notificationService.showError('Unable to delete this category.');
          }
        });
      }
    );
  }
}
