import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { HttpParams } from "@angular/common/http";
import { apiBaseUrl } from "../../../environments/environment.dev";
import { AdvertisementSubCategory } from "../../models/pakclassified/advertisementsubcategory.modal";
import { Observable } from "rxjs";



@Injectable({
    providedIn: 'root'
})
export class AdvertisementSubCategoryService {

    private httpClient = inject(HttpClient);
    private baseUrl = `${apiBaseUrl}vehicle-models/`;

    constructor( ) { }
    display() {
        console.log("Hello Advertisement Sub Category Services!!")
    }

    getById(id:number){
         return this.httpClient.get<AdvertisementSubCategory>(`${this.baseUrl}${id}/`);
    }

    getByCategoryId(categoryId:number) {
         return this.httpClient.get<AdvertisementSubCategory[]>(this.baseUrl, {
          params: new HttpParams().set('category', categoryId)
         });
    }

    getAll() {
        return this.httpClient.get<AdvertisementSubCategory[]>(this.baseUrl);
    }

    create(req:AdvertisementSubCategory) {
        return this.httpClient.post<AdvertisementSubCategory>(this.baseUrl, this.toPayload(req));
    }

    update(id:number, req:AdvertisementSubCategory) {
        return this.httpClient.put<AdvertisementSubCategory>(`${this.baseUrl}${id}/`, this.toPayload(req));
    }

    delete(id:number){
        return this.httpClient.delete(`${this.baseUrl}${id}/`);
    }

    private toPayload(req: AdvertisementSubCategory) {
        return {
            name: req.name,
            description: req.description,
            image: req.image,
            categoryId: req.categoryId,
            launchYear: req.launchYear,
            launchPrice: req.launchPrice,
            engineCapacity: req.engineCapacity,
            engineType: req.engineType,
            transmission: req.transmission,
            bodyType: req.bodyType,
            driveType: req.driveType,
            seatingCapacity: req.seatingCapacity,
            fuelType: req.fuelType,
            variant: req.variant,
            colorOptions: req.colorOptions
        };
    }
}