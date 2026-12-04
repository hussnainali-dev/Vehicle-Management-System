import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map } from "rxjs";
import { apiBaseUrl } from '../../../environments/environment.dev';
import { CityArea } from '../../models/location/cityarea.modal';



@Injectable({
    providedIn: 'root'
})
export class CityAreaService {

    private httpClient = inject(HttpClient);
    private baseUrl = `${apiBaseUrl}cities/`;

    getAll() {
        return this.httpClient.get<string[]>(this.baseUrl).pipe(
            map(cities => cities.map((name, index) => this.toCityArea(name, index)))
        );
    }

    private toCityArea(name: string, id: number): CityArea {
        return { id, name, cityId: id, cityName: name, Advertisements: [] };
    }
}