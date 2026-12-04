import { City } from "./city.modal";

export interface Province {
    id: number;
    name: string;
    countryId: number;
    countryName: string;
    Cities: City[];
}