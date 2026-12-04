import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NotificationService } from '../../core/services/common/notification/notification.service';
import { AdvertisementCategoryService } from '../../core/services/pakclassified/advertisementcategory.service';
import { AdvertisementCategory } from '../../core/models/pakclassified/advertisementcategories.modal';
import { AdvertisementSubCategoryService } from '../../core/services/pakclassified/advertisementsubcategory.service';
import { AdvertisementSubCategory } from '../../core/models/pakclassified/advertisementsubcategory.modal';
import { Router, RouterLink } from '@angular/router';
import { LoadingService } from '../../core/services/common/loading/loading.service';
import { AdvertisementService } from '../../core/services/pakclassified/advertisement.service';
import { AdvertisementOutput } from '../../core/models/pakclassified/advertisementoutput.modal';

@Component({
  standalone: true,
    selector: 'app-admin-dashboard',
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './admin-dashboard.html',
    styleUrl: './admin-dashboard.css'
})
export class AdminDashboard implements OnInit {

    // Snackbar for notifications
    constructor(
        private snackBar: MatSnackBar,
        private router: Router
    ) { }

    // Dependency Injection
    addcateService = inject(AdvertisementCategoryService);
    vehicleService = inject(AdvertisementService);
    addsubcateService = inject(AdvertisementSubCategoryService)
    notificationService = inject(NotificationService);
    loadingService = inject(LoadingService)

    categories: AdvertisementCategory[] = [];
    subcategories: AdvertisementSubCategory[] = [];
    vehicles: AdvertisementOutput[] = [];

    // Category Form Function 

    CateForm = new FormGroup({
        name: new FormControl('', [Validators.required, Validators.maxLength(25), Validators.nullValidator, Validators.pattern("^[A-Za-z]+(?:[ '-][A-Za-z]+)*$")]),
        description: new FormControl('', [Validators.maxLength(950), Validators.pattern("^[A-Za-z0-9 ,.!?'\r\n-]*$")]),
        createdDate: new FormControl(''),
        image: new FormControl('')
    });

    get name_cate() {
        return this.CateForm.get('name');
    }
    get description_cate() {
        return this.CateForm.get('description');
    }
    get image_cate() {
        return this.CateForm.get('image');
    }

    // SubCategory Form Function 

    SubCateForm = new FormGroup({
        name: new FormControl('', [Validators.required, Validators.maxLength(50), Validators.nullValidator, Validators.pattern("^[A-Za-z0-9 @._!#$%&*-]+$")]),
        description: new FormControl('', [Validators.required, Validators.maxLength(750), Validators.nullValidator, Validators.pattern("^[A-Za-z0-9 ,.!?'\r\n-]+$")]),
        image: new FormControl('', [Validators.required, Validators.nullValidator]),
        createdDate: new FormControl(''),
        categoryId: new FormControl('', [Validators.required, Validators.nullValidator]),
        launchYear: new FormControl('', [Validators.required, Validators.nullValidator, Validators.minLength(4), Validators.maxLength(4), Validators.pattern('^(19|20)\\d{2}$')]),
        launchPrice: new FormControl('', [Validators.required, Validators.nullValidator, Validators.maxLength(8), Validators.pattern('^[0-9]+(\\.[0-9]{1,2})?$')]),
        engineCapacity: new FormControl('', [Validators.required, Validators.nullValidator, Validators.minLength(2), Validators.maxLength(6), Validators.pattern('^[0-9]{1,4}(cc|CC|l|L)?$')]),
        engineType: new FormControl('', [Validators.required, Validators.nullValidator, Validators.pattern('^[A-Za-z ]+$')]),
        transmission: new FormControl('', [Validators.required, Validators.nullValidator]),
        bodyType: new FormControl('', [Validators.required, Validators.nullValidator]),
        driveType: new FormControl('', [Validators.required, Validators.nullValidator]),
        seatingCapacity: new FormControl('', [Validators.required, Validators.nullValidator]),
        fuelType: new FormControl('', [Validators.required, Validators.nullValidator]),
        variant: new FormControl('', [Validators.required, Validators.nullValidator,Validators.pattern('^[A-Za-z0-9 -]+$')]),
        colorOptions: new FormControl('', [Validators.required, Validators.nullValidator, Validators.pattern('^[A-Za-z, ]+$')])
    });

    get name_subcate() {
        return this.SubCateForm.get('name');
    }
    get description_subcate() {
        return this.SubCateForm.get('description');
    }
    get image_subcate() {
        return this.SubCateForm.get('image');
    }
    get categoryId_subcate() {
        return this.SubCateForm.get('categoryId');
    }
    get launchYear_subcate() {
        return this.SubCateForm.get('launchYear');
    }
    get launchPrice_subcate() {
        return this.SubCateForm.get('launchPrice');
    }
    get engineCapacity_subcate() {
        return this.SubCateForm.get('engineCapacity');
    }
    get engineType_subcate() {
        return this.SubCateForm.get('engineType');
    }
    get transmission_subcate() {
        return this.SubCateForm.get('transmission');
    }
    get bodyType_subcate() {
        return this.SubCateForm.get('bodyType');
    }
    get driveType_subcate() {
        return this.SubCateForm.get('driveType');
    }
    get seatingCapacity_subcate() {
        return this.SubCateForm.get('seatingCapacity');
    }
    get fuelType_subcate() {
        return this.SubCateForm.get('fuelType');
    }
    get variant_subcate() {
        return this.SubCateForm.get('variant');
    }
    get colorOptions_subcate() {
        return this.SubCateForm.get('colorOptions');
    }


    onFileSelectedCategory(event: any) {
        const file = event.target.files[0];
       if (file) {
         const reader = new FileReader();
         reader.onload = () => {
            const base64String = reader.result as string;
            this.CateForm.get('image')?.setValue(base64String);
         };
         reader.readAsDataURL(file); // file ko base64 string me convert karega
      }
    }


    onFileSelectedSubCategory(event: any) {
        const file = event.target.files[0];
       if (file) {
         const reader = new FileReader();
         reader.onload = () => {
            const base64String = reader.result as string;
            this.SubCateForm.get('image')?.setValue(base64String);
         };
         reader.readAsDataURL(file); // file ko base64 string me convert karega
      }
    }


    ngOnInit() {
        this.loadingService.show();

        this.addcateService.getAll().subscribe({
            next: data => {
                this.categories = data;
                this.loadingService.hide();
            },
            error: error => {
                this.loadingService.hide();
                console.error('Error loading categories:', error);
            }
        });
        this.vehicleService.getAll().subscribe({
            next: data => this.vehicles = data,
            error: error => console.error('Error loading vehicle listings:', error)
        });
    }

    moderateVehicle(vehicle: AdvertisementOutput, status: 'approved' | 'rejected'): void {
        this.vehicleService.moderate(vehicle.id, status).subscribe({
            next: updated => {
                this.vehicles = this.vehicles.map(item => item.id === updated.id ? updated : item);
                this.notificationService.showSuccess(`Vehicle listing ${status}.`);
            },
            error: error => {
                console.error('Unable to moderate vehicle listing:', error);
                this.notificationService.showError('Unable to update this listing.');
            }
        });
    }


    CateSubmit() {

        this.loadingService.show();

        console.log("Category Form Value:", this.CateForm.getRawValue());

        if (!this.CateForm.valid) {
            this.loadingService.hide();
            this.notificationService.showError("Please fill all required fields correctly.");
            return;
        }

        if (this.CateForm.valid) {
            const rawData = this.CateForm.getRawValue();

            const cate = {
                id: 0,
                name: rawData.name || '',
                description: rawData.description || '',
                image: rawData.image || '',
                createdDate: rawData.createdDate ? new Date(rawData.createdDate).toISOString() : new Date().toISOString()
            };


            console.log("Object Category", cate);

            this.loadingService.show();

            this.addcateService.create(cate).subscribe({
                next: (data) => {
                    console.log("New Car Brand Saved:", data);
                    this.loadingService.hide();

                    this.notificationService.showSuccess("New Car Brand Added successfully.");
                    this.CateForm.reset();
                },
                error: (err) => {
                    this.loadingService.hide();
                    console.error("Backend Error:", err);
                    if (err.status === 401) {

                        this.CateForm.setErrors({ invalidcategoryform: true });

                        this.CateForm.get('name')?.setErrors({ invalid: true });
                        this.CateForm.get('description')?.setErrors({ invalid: true });
                        this.CateForm.get('image')?.setErrors({ invalid: true });
                    } else {
                        this.loadingService.hide();

                        this.snackBar.open('Something went wrong. Please try again.', '', {
                            duration: 5000,
                            panelClass: ['error-snackbar']
                        });
                    }
                }
            });
        }
    }

    SubCateSubmit() {
        this.loadingService.show();

        console.log("Sub Category Form Value:", this.SubCateForm.getRawValue());

        if (!this.SubCateForm.valid) {
            this.loadingService.hide();
            this.notificationService.showError("Please fill all required fields correctly.");
            return;
        }

        if (this.SubCateForm.valid) {
            const rawData = this.SubCateForm.getRawValue();
            const selectedCategoryId = Number(rawData.categoryId);
            const selectedlaunchYear = Number(rawData.launchYear);
            const selectedlaunchPrice = Number(rawData.launchPrice);
            const selectedseatingCapacity = Number(rawData.seatingCapacity);

            // Selected CategoryId find karein
            const selectedCategory = this.categories.find(x => x.id === selectedCategoryId);

            if (!selectedCategory) {
                this.snackBar.open("Please select a valid categoryId", "", {
                    duration: 5000,
                    panelClass: ['error-snackbar']
                });
                return;
            }

            const subcate = {
                id: 0,
                name: rawData.name || '',
                description: rawData.description || '',
                image: rawData.image || '',
                createdDate: rawData.createdDate ? new Date(rawData.createdDate).toISOString() : new Date().toISOString(),
                categoryId: selectedCategoryId,
                category: selectedCategory,

                launchYear: selectedlaunchYear,
                launchPrice: selectedlaunchPrice,
                engineCapacity: rawData.engineCapacity || '',
                engineType: rawData.engineType || '',
                transmission: rawData.transmission || '',
                bodyType: rawData.bodyType || '',
                driveType: rawData.driveType || '',
                seatingCapacity: selectedseatingCapacity,
                fuelType: rawData.fuelType || '',
                variant: rawData.variant || '',
                colorOptions: rawData.colorOptions || ''
            };


            console.log("Sub Category Object with both CategoryId and Category:", subcate);

            this.loadingService.show();

            this.addsubcateService.create(subcate).subscribe({
                next: (data) => {
                    console.log("New Car Brand Model Saved:", data);

                    this.loadingService.hide();
                    this.notificationService.showSuccess("New Car Brand Model Added successfully.");
                    this.SubCateForm.reset();
                },
                error: (err) => {
                    this.loadingService.hide();
                    console.error("Backend Error:", err);
                    if (err.status === 401) {

                        this.SubCateForm.setErrors({ invalidsubcategoryform: true });

                        this.SubCateForm.get('name')?.setErrors({ invalid: true });
                        this.SubCateForm.get('description')?.setErrors({ invalid: true });
                        this.SubCateForm.get('image')?.setErrors({ invalid: true });
                        this.SubCateForm.get('categoryId')?.setErrors({ invalid: true });

                        this.SubCateForm.get('launchYear')?.setErrors({ invalid: true });
                        this.SubCateForm.get('launchPrice')?.setErrors({ invalid: true });
                        this.SubCateForm.get('engineCapacity')?.setErrors({ invalid: true });
                        this.SubCateForm.get('engineType')?.setErrors({ invalid: true });
                        this.SubCateForm.get('transmission')?.setErrors({ invalid: true });
                        this.SubCateForm.get('bodyType')?.setErrors({ invalid: true });
                        this.SubCateForm.get('driveType')?.setErrors({ invalid: true });
                        this.SubCateForm.get('seatingCapacity')?.setErrors({ invalid: true });
                        this.SubCateForm.get('fuelType')?.setErrors({ invalid: true });
                        this.SubCateForm.get('varaint')?.setErrors({ invalid: true });
                        this.SubCateForm.get('colorOptions')?.setErrors({ invalid: true });
                    } else {
                        this.loadingService.hide();

                        this.snackBar.open('Something went wrong. Please try again.', '', {
                            duration: 5000,
                            panelClass: ['error-snackbar']
                        });
                    }
                }
            });
        }
    }
}
