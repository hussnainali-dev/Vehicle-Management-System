import { Advertisement } from "./advertisement.modal";


export interface AdvertisementSubCategory {
    id: number;
    name: string;
    description: string;
    image: string;
    categoryId: number;
    categoryName?: string;
    createdDate: string;

    launchYear: number;
    launchPrice: number;
    engineCapacity: string;
    engineType: string;
    transmission: string;
    bodyType: string;
    driveType: string;
    seatingCapacity: number;
    fuelType: string;
    variant: string;
    colorOptions: string;

    Advertisement?: Advertisement[];
}