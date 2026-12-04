import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { map } from "rxjs";
import { apiBaseUrl } from "../../../environments/environment.dev";
import { AdvertisementCategory } from "../../models/pakclassified/advertisementcategories.modal";



@Injectable({
    providedIn: 'root'
})
export class AdvertisementCategoryService {

    private httpClient = inject(HttpClient);
    private baseUrl = `${apiBaseUrl}categories/`;

    constructor( ) { }
    display() {
        console.log("Hello Advertisement Category Services!!")
    }

    getById(id:number){
        return this.httpClient.get<{ id: number; name: string }>(`${this.baseUrl}${id}/`).pipe(
            map(category => this.toCategory(category))
        );
    }

    getAll() {
        return this.httpClient.get<{ id: number; name: string }[]>(this.baseUrl).pipe(
            map(categories => categories.map(category => this.toCategory(category)))
        );
    }

    create(req:AdvertisementCategory) {
        return this.httpClient.post<{ id: number; name: string }>(this.baseUrl, { name: req.name }).pipe(
            map(category => this.toCategory(category))
        );
    }

    update(id:number, req:AdvertisementCategory) {
        return this.httpClient.put<{ id: number; name: string }>(`${this.baseUrl}${id}/`, { name: req.name }).pipe(
            map(category => this.toCategory(category))
        );
    }

    delete(id:number){
        return this.httpClient.delete(`${this.baseUrl}${id}/`);
    }

    private toCategory(category: { id: number; name: string }): AdvertisementCategory {
        return {
            id: category.id,
            name: category.name,
            description: '',
            image: 'images/1.jpg',
            createdDate: ''
        };
    }
}