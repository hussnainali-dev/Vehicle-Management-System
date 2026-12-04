import { Province } from "./province.modal";

export interface Country {
    id: number;
    name: string;
    Provinces: Province[];
}