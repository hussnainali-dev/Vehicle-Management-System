import { Component, destroyPlatform, OnInit } from '@angular/core';
import { AdvertisementSubCategoryService } from '../../core/services/pakclassified/advertisementsubcategory.service';
import { AdvertisementSubCategory } from '../../core/models/pakclassified/advertisementsubcategory.modal';
import { identity } from 'rxjs';
import { AdvertisementCategory } from '../../core/models/pakclassified/advertisementcategories.modal';
import { AdvertisementCategoryService } from '../../core/services/pakclassified/advertisementcategory.service';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { LoadingService } from '../../core/services/common/loading/loading.service';

@Component({
  standalone: true,
  selector: 'app-subcategory-details',
  imports: [],
  templateUrl: './subcategory-details.html',
  styleUrl: './subcategory-details.css'
})
export class SubcategoryDetails implements OnInit {


  constructor(
    private subcateService: AdvertisementSubCategoryService,
    private cateService: AdvertisementCategoryService,
    private loadingService: LoadingService,
    private route: ActivatedRoute
  ) { }

  subcate!: AdvertisementSubCategory | null;
  cate: AdvertisementCategory[] = [];
  category: AdvertisementCategory | null = null;

  ngOnInit() : void {

    this.loadingService.show();

    this.cateService.getAll().subscribe({
      next: (c : AdvertisementCategory[]) => {
        console.log('category details:', c);
        this.cate = c;

        this.loadingService.hide();
        
        const idParam = this.route.snapshot.paramMap.get('id');
        const id = idParam ? +idParam : null;

        if(id && !isNaN(id)) {
          this.loadSubCateDetail(id);
        }else {
          this.subcate = null;
        }

      },
      error: (err) => {
        this.loadingService.hide();
        console.log('Error during fetching category details:', err);
      }
    });
  }

   private loadSubCateDetail(id: number): void {

      this.subcateService.getById(id).subscribe({
        next: (detail: any) => {
          if (!detail) {
            console.warn(`No Subcategory found for id: ${id}`);
            this.subcate = null;
            return;
          }
  
          this.subcate = {
            id: detail.id,
            name: detail.name,
            description: detail.description,
            image: detail.image,
            createdDate: detail.createdDate,
            categoryId: detail.categoryId,
            categoryName: detail.categoryName,

            launchYear: detail.launchYear,
            launchPrice: detail.launchPrice,
            engineCapacity: detail.engineCapacity,
            engineType: detail.engineType,
            transmission: detail.transmission,
            bodyType: detail.bodyType,
            driveType: detail.driveType,
            seatingCapacity: detail.seatingCapacity,
            fuelType: detail.fuelType,
            variant: detail.variant,
            colorOptions: detail.colorOptions
          } as AdvertisementSubCategory;

          this.cateService.getById(detail.categoryId).subscribe({
          next: (obj: any) => {
            this.category = obj;
          },
          error: (err) => {
            console.log('Error during fetching category by id:', err);
            this.category = null;
          }
        });

        },
        error: err => {
          console.error('Post Details load error:', err);
          this.subcate = null;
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
