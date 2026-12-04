import { Component, inject, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors } from '@angular/forms';
import { AdvertisementService } from '../../core/services/pakclassified/advertisement.service';
import { NotificationService } from '../../core/services/common/notification/notification.service';
import { AdvertisementCategoryService } from '../../core/services/pakclassified/advertisementcategory.service';
import { CityAreaService } from '../../core/services/location/cityarea.service';
import { CityArea } from '../../core/models/location/cityarea.modal';
import { SearchresultPost } from '../searchresult-post/searchresult-post';
import { LoadingService } from '../../core/services/common/loading/loading.service';
import { AdvertisementCategory } from '../../core/models/pakclassified/advertisementcategories.modal';
import { AdvertisementOutput } from '../../core/models/pakclassified/advertisementoutput.modal';

export type SearchForm = FormGroup<{
  keyword: FormControl<string | null>;
  categoryId: FormControl<number | null>;
  cityAreaId: FormControl<number | null>;
}>;

export function atLeastOneRequired(control: AbstractControl): ValidationErrors | null {
  const keyword = control.get('keyword')?.value;
  const categoryId = control.get('categoryId')?.value;
  const cityAreaId = control.get('cityAreaId')?.value;

  if (
    (keyword && keyword.trim() !== '') ||
    (categoryId && categoryId !== 0) ||
    (cityAreaId && cityAreaId !== 0)
  ) {
    return null;
  }

  return { atLeastOneRequired: true };
}

@Component({
  standalone: true,
  selector: 'app-search-navbar',
  imports: [ReactiveFormsModule, SearchresultPost],
  templateUrl: './search-navbar.html',
  styleUrl: './search-navbar.css'
})
export class SearchNavbar implements OnInit {

  private notificationService = inject(NotificationService);
  private advService = inject(AdvertisementService);
  private categoryService = inject(AdvertisementCategoryService);
  private cityareaService = inject(CityAreaService);
  private loadingService = inject(LoadingService);
  private fb = inject(FormBuilder);

  searchSubmitted = false;
  advertisements: AdvertisementOutput[] = [];
  searchcategory: AdvertisementCategory[] = [];
  searchcityarea: CityArea[] = [];

  form: SearchForm = this.fb.group(
    {
      keyword: this.fb.control<string | null>(''),
      categoryId: this.fb.control<number | null>(null),
      cityAreaId: this.fb.control<number | null>(null),
    },
    { validators: atLeastOneRequired }
  );

  ngOnInit() {
    this.categoryService.getAll().subscribe({
      next: (data) => (this.searchcategory = data),
      error: (err) => console.error('Error fetching search categories:', err)
    });

    this.cityareaService.getAll().subscribe({
      next: (data) => (this.searchcityarea = data),
      error: (err) => console.error('Error fetching search city areas:', err)
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.notificationService.showInfo('Enter a keyword or choose a filter to search.');
      return;
    }

    const values = this.form.getRawValue();
    const city = this.searchcityarea.find(area => area.id === values.cityAreaId)?.name;

    this.loadingService.show();

    this.advService
      .searchByQuery(
        values.keyword?.trim() || undefined,
        values.categoryId ?? undefined,
        city
      )
      .subscribe({
        next: (data) => {
          this.advertisements = data.map((sr: any) => ({
            ...sr,
            images: sr.images ?? [],
            Tags: sr.tags ?? []
          }));

          this.loadingService.hide();
          this.searchSubmitted = true;

          if (this.advertisements.length > 0) {
            this.notificationService.showSuccess('Advertisement found');
          } else {
            this.notificationService.showInfo('No advertisements found!');
          }
        },
        error: () => {
          this.loadingService.hide();
          this.notificationService.showError('Something went wrong while fetching advertisements!');
        }
      });
  }
}