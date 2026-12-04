export interface Vehicle {
  id: number;
  seller: number;
  seller_name: string;
  category: number | null;
  category_name: string | null;
  title: string;
  manufacturer: string;
  model: string;
  year: number;
  price: number;
  city: string;
  condition: 'new' | 'used';
  mileage_km: number;
  description: string;
  image: string | null;
  registration_city: string;
  number_plate: string;
  exterior_color: string;
  is_registered: boolean;
  is_negotiable: boolean;
  contact_number: string;
  listing_type: 'sale' | 'wanted' | 'exchange';
  starts_on: string | null;
  ends_on: string | null;
  status: 'pending' | 'approved' | 'rejected' | 'sold';
  created_at: string;
}

export type VehicleDraft = Omit<Vehicle, 'id' | 'seller' | 'seller_name' | 'category_name' | 'status' | 'created_at' | 'image'> & {
  image: File | null;
};
