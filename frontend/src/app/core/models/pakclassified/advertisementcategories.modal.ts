import { AdvertisementSubCategory } from "./advertisementsubcategory.modal";

export interface AdvertisementCategory {
    id: number;
    name: string;
    description: string;
    image: string;
    createdDate: string;
    subCategories?: AdvertisementSubCategory[];
}