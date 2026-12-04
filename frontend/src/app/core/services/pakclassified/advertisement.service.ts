import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { apiBaseUrl } from '../../../environments/environment.dev';
import { AdvertisementOutput } from '../../models/pakclassified/advertisementoutput.modal';
import { Vehicle, VehicleDraft } from '../../models/pakclassified/vehicle.modal';

@Injectable({
  providedIn: 'root'
})
export class AdvertisementService {
  private httpClient = inject(HttpClient);
  private baseUrl = `${apiBaseUrl}vehicles/`;

  getById(id: number): Observable<AdvertisementOutput> {
    return this.httpClient.get<Vehicle>(`${this.baseUrl}${id}/`).pipe(map(vehicle => this.toAdvertisement(vehicle)));
  }

  searchByQuery(name?: string, categoryId?: number, city?: string): Observable<AdvertisementOutput[]> {
    let params = new HttpParams();
    if (name) params = params.set('q', name);
    if (categoryId) params = params.set('category', categoryId);
    if (city) params = params.set('city', city);

    return this.httpClient.get<Vehicle[]>(this.baseUrl, { params }).pipe(
      map(vehicles => vehicles.map(vehicle => this.toAdvertisement(vehicle)))
    );
  }

  getAll(): Observable<AdvertisementOutput[]> {
    return this.httpClient.get<Vehicle[]>(this.baseUrl).pipe(
      map(vehicles => vehicles.map(vehicle => this.toAdvertisement(vehicle)))
    );
  }

  getPostByUserId(_userId?: number): Observable<AdvertisementOutput[]> {
    return this.httpClient.get<Vehicle[]>(`${this.baseUrl}mine/`).pipe(
      map(vehicles => vehicles.map(vehicle => this.toAdvertisement(vehicle)))
    );
  }

  create(req: VehicleDraft): Observable<Vehicle> {
    return this.httpClient.post<Vehicle>(this.baseUrl, this.toFormData(req));
  }

  update(id: number, req: VehicleDraft): Observable<Vehicle> {
    return this.httpClient.put<Vehicle>(`${this.baseUrl}${id}/`, this.toFormData(req));
  }

  moderate(id: number, status: Vehicle['status']): Observable<AdvertisementOutput> {
    return this.httpClient.post<Vehicle>(`${this.baseUrl}${id}/moderate/`, { status }).pipe(
      map(vehicle => this.toAdvertisement(vehicle))
    );
  }

  delete(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}${id}/`);
  }

  private toFormData(vehicle: VehicleDraft): FormData {
    const formData = new FormData();
    Object.entries(vehicle).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') {
        formData.append(key, value instanceof File ? value : String(value));
      }
    });
    return formData;
  }

  private toAdvertisement(vehicle: Vehicle): AdvertisementOutput {
    const image = vehicle.image || 'images/1.jpg';
    const cityArea = {
      id: 0,
      name: vehicle.city,
      cityId: 0,
      cityName: '',
      Advertisements: []
    };

    return {
      name: vehicle.title,
      description: vehicle.description,
      image,
      categoryId: vehicle.category ?? 0,
      categoryName: vehicle.manufacturer,
      launchYear: vehicle.year,
      launchPrice: Number(vehicle.price),
      engineCapacity: '',
      engineType: '',
      transmission: '',
      bodyType: '',
      driveType: '',
      seatingCapacity: 0,
      fuelType: '',
      variant: vehicle.model,
      colorOptions: vehicle.exterior_color,
      id: vehicle.id,
      subCategoryId: vehicle.category ?? 0,
      subCategory: {
        id: vehicle.category ?? 0,
        name: vehicle.model,
        description: '',
        image: '',
        categoryId: vehicle.category ?? 0,
        categoryName: vehicle.manufacturer,
        createdDate: vehicle.created_at,
        launchYear: vehicle.year,
        launchPrice: Number(vehicle.price),
        engineCapacity: '',
        engineType: '',
        transmission: '',
        bodyType: '',
        driveType: '',
        seatingCapacity: 0,
        fuelType: '',
        variant: vehicle.model,
        colorOptions: vehicle.exterior_color
      },
      statusId: 0,
      status: { id: 0, name: vehicle.status },
      typeId: 0,
      type: { id: 0, name: vehicle.listing_type, Advertisement: [] },
      postedById: vehicle.seller,
      postedBy: { id: vehicle.seller, name: vehicle.seller_name } as AdvertisementOutput['postedBy'],
      cityAreaId: 0,
      cityArea,
      city: { id: 0, name: vehicle.city } as AdvertisementOutput['city'],
      title: vehicle.title,
      price: Number(vehicle.price),
      clientDescription: vehicle.description,
      hits: 0,
      endsOn: vehicle.ends_on ?? '',
      startsOn: vehicle.starts_on ?? '',
      createdDate: vehicle.created_at,
      year: vehicle.year,
      mileage: vehicle.mileage_km,
      condition: vehicle.condition,
      registrationCity: vehicle.registration_city,
      numberPlate: vehicle.number_plate,
      exteriorColor: vehicle.exterior_color,
      isRegistered: vehicle.is_registered,
      isNegotiable: vehicle.is_negotiable,
      contactNumber: vehicle.contact_number,
      images: vehicle.image ? [{
        id: 0,
        rank: 1,
        caption: vehicle.image,
        content: vehicle.image,
        advertisementId: vehicle.id,
        CreatedDate: vehicle.created_at,
        CreatedBy: vehicle.seller,
        isDeleted: false
      }] : [],
      Tags: []
    } as AdvertisementOutput;
  }
}
