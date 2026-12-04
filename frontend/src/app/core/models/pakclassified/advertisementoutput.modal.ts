import { City } from "../location/city.modal";
import { CityArea } from "../location/cityarea.modal";
import { User } from "../user/user.modal";
import { Advertisement } from "./advertisement.modal";
import { AdvertisementImage } from "./advertisementimage.modal";
import { AdvertisementStatus } from "./advertisementstatus.modal";
import { AdvertisementSubCategory } from "./advertisementsubcategory.modal";
import { AdvertisementTag } from "./advertisementtag.modal";
import { AdvertisementType } from "./advertisementtype.modal";

export interface AdvertisementOutput {

    name: string;
    description: string;
    image: string;
    categoryId: number;
    categoryName: string;
    advertisement?: Advertisement;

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

    id: number;
    subCategoryId: number;
    subCategory?: AdvertisementSubCategory;

    statusId: number;
    status?: AdvertisementStatus;

    typeId: number;
    type?: AdvertisementType;

    postedById: number;
    postedBy?: User;
    
    cityAreaId: number;
    cityArea: CityArea;
    city: City;

    title: string;
    price: number;
    clientDescription: string;
    hits: number;
    endsOn: string;
    startsOn: string;
    createdDate: string;

    
    year: number;
    mileage: number;
    condition: string;
    registrationCity: string;
    numberPlate: string;
    exteriorColor: string;
    isRegistered: boolean;
    isNegotiable: boolean;
    contactNumber: string;


    images?: AdvertisementImage[];
    Tags: AdvertisementTag[];
}