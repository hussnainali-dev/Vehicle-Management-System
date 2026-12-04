import { Advertisement } from "./advertisement.modal";

export interface AdvertisementTag {
    id: number;
    name: string;
    noOfSearches: number;
    Advertisement: Advertisement[];
}