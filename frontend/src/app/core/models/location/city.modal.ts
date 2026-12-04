import { CityArea } from "./cityarea.modal";

export interface City {
    id: number;
    name: string;
    provinceId: number;
    provinceName: string;
    CityAreas: CityArea[];
}