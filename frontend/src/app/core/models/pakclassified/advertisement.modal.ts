import { City } from "../location/city.modal";
import { CityArea } from "../location/cityarea.modal";
import { User } from "../user/user.modal";
import { AdvertisementImage } from "./advertisementimage.modal";
import { AdvertisementStatus } from "./advertisementstatus.modal";
import { AdvertisementSubCategory } from "./advertisementsubcategory.modal";
import { AdvertisementTag } from "./advertisementtag.modal";
import { AdvertisementType } from "./advertisementtype.modal";

export interface Advertisement {
    Id: number;
    SubCategoryId: number;
    SubCategory?: AdvertisementSubCategory;

    StatusId: number;
    Status?: AdvertisementStatus;

    TypeId: number;
    Type?: AdvertisementType;

    PostedById: number;
    PostedBy?: User;

    CityAreaId: number;
    CityArea?: CityArea;
    City?: City;

    Name: string;
    Price: number;
    Description: string;
    Hits: number;
    EndsOn: string;
    StartsOn: string;
    CreatedDate: string;

    Year: number;
    Mileage: number;
    Condition: string;
    RegistrationCity: string;
    NumberPlate: string;
    ExteriorColor: string;
    IsRegistered: boolean;
    IsNegotiable: boolean;
    ContactNumber: string;

    Images?: AdvertisementImage[];
    Tags: AdvertisementTag[];
}