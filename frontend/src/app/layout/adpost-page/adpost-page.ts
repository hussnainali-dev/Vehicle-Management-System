import { Component, OnInit, inject } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NgSelectModule } from '@ng-select/ng-select';
import { AdvertisementCategoryService } from '../../core/services/pakclassified/advertisementcategory.service';
import { AdvertisementService } from '../../core/services/pakclassified/advertisement.service';
import { AuthService } from '../../core/services/auth.service';
import { LoadingService } from '../../core/services/common/loading/loading.service';
import { NotificationService } from '../../core/services/common/notification/notification.service';
import { AdvertisementCategory } from '../../core/models/pakclassified/advertisementcategories.modal';
import { AdvertisementSubCategory } from '../../core/models/pakclassified/advertisementsubcategory.modal';
import { VehicleDraft } from '../../core/models/pakclassified/vehicle.modal';

export function dateStartDateRangeValidity(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;
  const date = new Date(control.value);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today ? { dateStartDateRangeValidity: true } : null;
}

export function dateEndDateRangeValidity(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;
  const date = new Date(control.value);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date <= today ? { dateEndDateRangeValidity: true } : null;
}

@Component({
  standalone: true,
  selector: 'app-adpost-page',
  imports: [CommonModule, ReactiveFormsModule, NgSelectModule],
  templateUrl: './adpost-page.html',
  styleUrl: './adpost-page.css'
})
export class AdpostPage implements OnInit {
  constructor(
    public authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) { }

  private advertisementService = inject(AdvertisementService);
  private categoryService = inject(AdvertisementCategoryService);
  private notificationService = inject(NotificationService);
  private loadingService = inject(LoadingService);

  subcategories: AdvertisementSubCategory[] = [];
  statuses = [{ id: 'pending', name: 'Pending review' }];
  types = [
    { id: 'sale', name: 'For sale' },
    { id: 'wanted', name: 'Wanted' },
    { id: 'exchange', name: 'Exchange' }
  ];

  PostAdvertisementForm = new FormGroup({
    SubCategoryId: new FormControl<number | null>(null),
    StatusId: new FormControl('pending'),
    TypeId: new FormControl('sale', [Validators.required]),
    City: new FormControl('', [Validators.required, Validators.maxLength(60)]),
    Name: new FormControl('', [Validators.required, Validators.maxLength(150)]),
    Manufacturer: new FormControl('', [Validators.required, Validators.maxLength(60)]),
    Model: new FormControl('', [Validators.required, Validators.maxLength(60)]),
    Price: new FormControl<number | null>(null, [Validators.required, Validators.min(1)]),
    Description: new FormControl('', [Validators.maxLength(800)]),
    StartsOn: new FormControl(''),
    EndsOn: new FormControl(''),
    Year: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(1900),
      Validators.max(new Date().getFullYear() + 1)
    ]),
    Mileage: new FormControl<number | null>(null, [Validators.required, Validators.min(0)]),
    Condition: new FormControl('used', [Validators.required]),
    RegistrationCity: new FormControl(''),
    NumberPlate: new FormControl(''),
    ExteriorColor: new FormControl(''),
    IsRegistered: new FormControl(false, [Validators.required]),
    IsNegotiable: new FormControl(false, [Validators.required]),
    ContactNumber: new FormControl('', [Validators.required, Validators.pattern(/^(?:\+92|0)?3[0-9]{9}$/)]),
    Image: new FormControl<File | null>(null)
  });

  get post_SubCategory() { return this.PostAdvertisementForm.get('SubCategoryId'); }
  get post_Status() { return this.PostAdvertisementForm.get('StatusId'); }
  get post_Type() { return this.PostAdvertisementForm.get('TypeId'); }
  get post_CityArea() { return this.PostAdvertisementForm.get('City'); }
  get post_Name() { return this.PostAdvertisementForm.get('Name'); }
  get post_Manufacturer() { return this.PostAdvertisementForm.get('Manufacturer'); }
  get post_Model() { return this.PostAdvertisementForm.get('Model'); }
  get post_Price() { return this.PostAdvertisementForm.get('Price'); }
  get post_Description() { return this.PostAdvertisementForm.get('Description'); }
  get post_EndsOn() { return this.PostAdvertisementForm.get('EndsOn'); }
  get post_StartsOn() { return this.PostAdvertisementForm.get('StartsOn'); }
  get post_Year() { return this.PostAdvertisementForm.get('Year'); }
  get post_Mileage() { return this.PostAdvertisementForm.get('Mileage'); }
  get post_Condition() { return this.PostAdvertisementForm.get('Condition'); }
  get post_RegistrationCity() { return this.PostAdvertisementForm.get('RegistrationCity'); }
  get post_NumberPlate() { return this.PostAdvertisementForm.get('NumberPlate'); }
  get post_ExteriorColor() { return this.PostAdvertisementForm.get('ExteriorColor'); }
  get post_IsRegistered() { return this.PostAdvertisementForm.get('IsRegistered'); }
  get post_IsNegotiable() { return this.PostAdvertisementForm.get('IsNegotiable'); }
  get post_ContactNumber() { return this.PostAdvertisementForm.get('ContactNumber'); }
  get post_Images() { return this.PostAdvertisementForm.get('Image'); }

  ngOnInit(): void {
    this.categoryService.getAll().subscribe({
      next: (categories: AdvertisementCategory[]) => {
        this.subcategories = categories.map(category => ({
          id: category.id,
          name: category.name,
          description: category.description ?? '',
          image: category.image ?? '',
          categoryId: category.id,
          categoryName: category.name,
          createdDate: category.createdDate ?? '',
          launchYear: 0,
          launchPrice: 0,
          engineCapacity: '',
          engineType: '',
          transmission: '',
          bodyType: '',
          driveType: '',
          seatingCapacity: 0,
          fuelType: '',
          variant: '',
          colorOptions: ''
        }));
      },
      error: error => console.error('Error loading vehicle categories:', error)
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    if (file && !file.type.startsWith('image/')) {
      this.PostAdvertisementForm.controls.Image.setValue(null);
      this.PostAdvertisementForm.controls.Image.setErrors({ invalidImage: true });
      input.value = '';
      return;
    }
    this.PostAdvertisementForm.controls.Image.setValue(file);
  }

  postSubmit(): void {
    if (this.PostAdvertisementForm.invalid) {
      this.PostAdvertisementForm.markAllAsTouched();
      this.notificationService.showError('Please fill all required fields correctly.');
      return;
    }

    const raw = this.PostAdvertisementForm.getRawValue();
    const vehicle: VehicleDraft = {
      title: raw.Name ?? '',
      manufacturer: raw.Manufacturer ?? '',
      model: raw.Model ?? '',
      category: raw.SubCategoryId,
      year: Number(raw.Year),
      price: Number(raw.Price),
      city: raw.City ?? '',
      condition: (raw.Condition ?? 'used').toLowerCase() as 'new' | 'used',
      mileage_km: Number(raw.Mileage),
      description: raw.Description ?? '',
      image: raw.Image,
      registration_city: raw.RegistrationCity ?? '',
      number_plate: raw.NumberPlate ?? '',
      exterior_color: raw.ExteriorColor ?? '',
      is_registered: Boolean(raw.IsRegistered),
      is_negotiable: Boolean(raw.IsNegotiable),
      contact_number: raw.ContactNumber ?? '',
      listing_type: (raw.TypeId ?? 'sale') as VehicleDraft['listing_type'],
      starts_on: raw.StartsOn || null,
      ends_on: raw.EndsOn || null
    };

    this.loadingService.show();
    this.advertisementService.create(vehicle).subscribe({
      next: () => {
        this.loadingService.hide();
        this.PostAdvertisementForm.reset({
          StatusId: 'pending',
          TypeId: 'sale',
          Condition: 'used',
          IsRegistered: false,
          IsNegotiable: false
        });
        this.router.navigate(['/PakClassified/user/dashboard']);
        this.notificationService.showSuccess('Vehicle listing created and submitted for review.');
      },
      error: error => {
        this.loadingService.hide();
        console.error('Error creating vehicle listing:', error);
        this.snackBar.open('Unable to create the vehicle listing. Check the form and try again.', '', {
          duration: 5000,
          panelClass: ['error-snackbar']
        });
      }
    });
  }
}
