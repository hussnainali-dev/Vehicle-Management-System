import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { apiBaseUrl } from "../../../environments/environment.dev";
import { City } from "../../models/location/city.modal";



@Injectable({
    providedIn: 'root'
})
export class CityService {

    private httpClient = inject(HttpClient);
    private baseUrl = apiBaseUrl+'City';

    constructor( ) { }
    display() {
        console.log("Hello City Services!!")
    }

    getById(id:number){
         return this.httpClient.get<City>(`${this.baseUrl}/GetById/${id}`);
    }

    getAll() {
        return this.httpClient.get<City[]>(`${this.baseUrl}/GetAll`);
    }

    create(req:City) {
        return this.httpClient.post<City>(`${this.baseUrl}/Create`, req);
    }

    update(id:number, req:City) {
        return this.httpClient.put<City>(this.baseUrl+'/Update/'+id, req);
    }

    delete(id:number){
        return this.httpClient.delete(this.baseUrl+'/DeleteById/'+id);
    }
}