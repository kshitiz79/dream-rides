export type BikeCategory = "Sports" | "Cruiser" | "Adventure" | "Touring" | "Naked" | "Commuter";

export interface Motorcycle {
  id: string;
  name: string;
  brand: string;
  modelYear: number;
  category: BikeCategory;
  engineCc: number;
  power?: string;
  torque?: string;
  mileage?: string;
  transmission: string;
  fuelType: string;
  fuelCapacity?: string;
  seatHeight?: string;
  weight?: string;
  pricePerDay: number;
  securityDeposit: number;
  isAvailable: boolean;
  featured?: boolean;
  shortDescription: string;
  description: string;
  images: string[];
  features: string[];
  rentalConditions: string[];
  requirements: string[];
}

export type InquiryStatus =
  | "New"
  | "Contacted"
  | "In Discussion"
  | "Confirmed"
  | "Rejected"
  | "Completed";

export interface Inquiry {
  id: string;
  referenceId: string;
  customerName: string;
  phoneNumber: string;
  email: string;
  bikeId: string;
  bikeName: string;
  rentalStartDate: string;
  rentalEndDate: string;
  pickupLocation: string;
  pickupTime?: string;
  drivingExperience?: string;
  message?: string;
  status: InquiryStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface InquiryFormData {
  customerName: string;
  phoneNumber: string;
  email: string;
  bikeId: string;
  bikeName: string;
  rentalStartDate: string;
  rentalEndDate: string;
  pickupLocation: string;
  pickupTime?: string;
  drivingExperience?: string;
  message?: string;
}

