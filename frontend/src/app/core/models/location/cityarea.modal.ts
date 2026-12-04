import { Advertisement } from "../pakclassified/advertisement.modal";

export interface CityArea {
    id: number;
    name: string;
    cityId: number;
    cityName: string;
    Advertisements: Advertisement[];
}