import { Advertisement } from "./advertisement.modal";

export interface AdvertisementImage {
    id: number;
    rank: number;
    caption: string;
    content: string;
    advertisementId: number;
    CreatedDate : string;
    CreatedBy: number,
    isDeleted: boolean,
    Advertisement?: Advertisement;
}