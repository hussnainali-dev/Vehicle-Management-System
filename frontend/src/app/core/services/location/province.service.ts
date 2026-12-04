import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { apiBaseUrl } from "../../../environments/environment.dev";
import { Province } from "../../models/location/province.modal";



@Injectable({
    providedIn: 'root'
})
export class ProvinceService {

    private httpClient = inject(HttpClient);
    private baseUrl = apiBaseUrl+'v1';

    constructor( ) { }
    display() {
        console.log("Hello Province Services!!")
    }

    getById(id:number){
         return this.httpClient.get<Province>(`${this.baseUrl}/Province/${id}`);
    }

    getAll() {
        return this.httpClient.get<Province[]>(`${this.baseUrl}/Province`);
    }

    create(req:Province) {
        return this.httpClient.post<Province>(`${this.baseUrl}/Province`, req);
    }

    update(id:number, req:Province) {
        return this.httpClient.put<Province>(this.baseUrl+'/Province/'+id, req);
    }

    delete(id:number){
        return this.httpClient.delete(this.baseUrl+'/Province/'+id);
    }
}