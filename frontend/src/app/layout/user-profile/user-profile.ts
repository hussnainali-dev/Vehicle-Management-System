import { Component, inject, OnInit } from "@angular/core";
import { Router, RouterLink } from "@angular/router";
import { UserService } from "../../core/services/user/user.service";
import { User } from "../../core/models/user/user.modal";
import { CommonModule, CurrencyPipe } from "@angular/common";
import { AdvertisementService } from "../../core/services/pakclassified/advertisement.service";
import { CityAreaService } from "../../core/services/location/cityarea.service";
import { CityArea } from "../../core/models/location/cityarea.modal";
import { MatTooltip, MatTooltipModule } from "@angular/material/tooltip";
import { NotificationService } from "../../core/services/common/notification/notification.service";
import { MatButtonModule } from "@angular/material/button";
import { AuthService } from "../../core/services/auth.service";
import { LoadingService } from "../../core/services/common/loading/loading.service";
import { AdvertisementOutput } from "../../core/models/pakclassified/advertisementoutput.modal";

@Component({
  standalone: true,
  selector: "app-user-profile",
  imports: [RouterLink, MatTooltipModule, MatButtonModule, CommonModule],
  templateUrl: "./user-profile.html",
  styleUrl: "./user-profile.css",
})
export class UserProfile implements OnInit {
  constructor(
    public authService: AuthService,
    private AdvertisementService: AdvertisementService,
    private loadingService: LoadingService,
    private router: Router,
  ) {}

  UserService = inject(UserService);
  CityAreaService = inject(CityAreaService);
  NotificationService = inject(NotificationService);

  user: User | null = null;
  userdelete: User[] = [];
  advertisements: AdvertisementOutput[] = [];
  cityareas: CityArea[] = [];
  advertisementCounts: { [key: number]: AdvertisementOutput[] } = {};

  get totalAdsCounts(): number {
    return this.advertisements.length;
  }

  get activeAdsCounts(): number {
    return this.advertisements.filter(
      (ad) =>       ad.status?.name?.toLowerCase() === "approved",
    ).length;
  }

  ngOnInit() {
    this.loadingService.show();

    const userId = this.authService.getUserFromStorage()?.id ?? 0;

    // Fetch User
    this.UserService.getById(userId).subscribe({
      next: (data: any) => {
        this.user = {
          id: data.id,
          name: data.name,
          email: data.email,
          password: data.password,
          securityQuestion: data.securityQuestion,
          securityAnswer: data.securityAnswer,
          roleId: data.roleId,
          roleName: data.roleName,
          dateOfBirth: data.dateOfBirth,
          contactNumber: data.contactNumber,
          image: data.image,
          advertisements: data.advertisements ?? [],
        };
        this.loadingService.hide();
      },
      error: (err: any) => {
        this.loadingService.hide();
        console.log("get by userId list fetching error: ", err);
      },
    });

    this.loadingService.show();
    //Fetch CityArea
    this.CityAreaService.getAll().subscribe({
      next: (ca: CityArea[]) => {
        this.cityareas = ca;

        this.AdvertisementService.getPostByUserId(userId).subscribe({
          next: (ads: any[]) => {
            this.advertisements = ads.map((ad) => {
              const cityArea =
                this.cityareas.find((c) => c.id === ad.cityAreaId) || null;

              return {
                name: ad.name,
                description: ad.description,
                image: ad.image,
                categoryId: ad.categoryId,
                categoryName: ad.categoryName,
                advertisement: ad.advertisement ?? null,

                launchYear: ad.launchYear,
                launchPrice: ad.launchPrice,
                engineCapacity: ad.engineCapacity,
                engineType: ad.engineType,
                transmission: ad.transmission,
                bodyType: ad.bodyType,
                driveType: ad.driveType,
                seatingCapacity: ad.seatingCapacity,
                fuelType: ad.fuelType,
                variant: ad.variant,
                colorOptions: ad.colorOptions,

                id: ad.id,
                subCategoryId: ad.subCategoryId,
                subCategory: ad.subCategory,
                statusId: ad.statusId,
                status: ad.status,
                typeId: ad.typeId,
                type: ad.type,
                postedById: this.authService.getUserFromStorage()?.id ?? 0,
                postedBy: ad.postedBy,
                cityAreaId: ad.cityAreaId,
                cityArea: cityArea,
                city: ad.city,
                title: ad.title,
                price: ad.price,
                clientDescription: ad.clientDescription,
                hits: ad.hits,
                endsOn: ad.endsOn,
                startsOn: ad.startsOn,
                createdDate: ad.createdDate,

                year: ad.year,
                mileage: ad.mileage,
                condition: ad.condition,
                registrationCity: ad.registrationCity,
                numberPlate: ad.numberPlate,
                exteriorColor: ad.exteriorColor,
                isRegistered: ad.isRegistered,
                isNegotiable: ad.isNegotiable,
                contactNumber: ad.contactNumber,

                images: ad.images ?? [],
                Tags: ad.tags ?? [],
              } as AdvertisementOutput;
            });
            this.loadingService.hide();
          },
          error: (err) => {
            this.loadingService.hide();
            console.log("Error fetching advertisements", err);
          },
        });
      },
      error: (err) => {
        this.loadingService.hide();
        console.log("Error fetching city areas", err);
      },
    });
  }

  deleteUser(id: number) {
    this.NotificationService.showDecision(
      "Do you really want to delete this User?",
      "User Deleted Successfully!",
      () => {
        this.UserService.delete(id).subscribe({
          next: () => {
            this.loadingService.show();
            this.userdelete = this.userdelete.filter((u) => u.id !== id);
            this.authService.logout();
            this.loadingService.hide();

            console.log(`User ${id} deleted successfully`);
            this.router.navigate(["/www.PakClassified.com"]);
          },
          error: (err: any) => {
            this.loadingService.hide();
            console.log("Error deleting user id:", err);
          },
        });
      },
    );
  }

  deleteAdvertisement(id: number) {
    this.NotificationService.showDecision(
      "Do you really want to delete this advertisement?",
      "Advertisement Post Deleted Successfully!",
      () => {
        this.AdvertisementService.delete(id).subscribe({
          next: () => {
            this.loadingService.show();
            this.advertisements = this.advertisements.filter(
              (ad) => ad.id !== id,
            );
            this.loadingService.hide();
            console.log(`Advertisement ${id} deleted successfully`);
          },
          error: (err) => {
            this.loadingService.hide();
            console.log("Error deleting advertisement", err);
          },
        });
      },
    );
  }

  formatPakistaniCurrency(value: number): string {
    if (!value || isNaN(value)) return "PKR 0";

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
