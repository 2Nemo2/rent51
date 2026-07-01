// ─── Árazási sáv ─────────────────────────────────────────────
export interface PricingTier {
  minDays: number;
  maxDays: number | null; // null = korlátlan (pl. 30+ nap)
  pricePerDay: number; // HUF
}
// ─── Jármű ───────────────────────────────────────────────────
export interface IVehicle {
  _id: string;
  slug: string;
  brand: string;
  model: string;
  year: number;
  category: VehicleCategory;
  description: string;
  features: string[];
  images: string[];
  thumbnailImage: string;
  deposit: number;
  pricingTiers: PricingTier[];
  isAvailable: boolean;
  licensePlate?: string;
  createdAt: Date;
  updatedAt: Date;
}
export type VehicleCategory = "sedan" | "kombi" | "suv" | "kisbusz" | "egyeb";
// ─── Foglalás ─────────────────────────────────────────────────
export interface IBooking {
  _id: string;
  vehicle: string | IVehicle;
  vehicleSnapshot: {
    brand: string;
    model: string;
    year: number;
    licensePlate?: string;
  };
  customer: {
    name: string;
    email: string;
    phone: string;
    notes?: string;
  };
  startDate: Date;
  endDate: Date;
  totalDays: number;
  pricePerDay: number;
  totalPrice: number;
  deposit: number;
  status: BookingStatus;
  adminNotes?: string;
  confirmedAt?: Date;
  cancelledAt?: Date;
  cancellationReason?: string;
  createdAt: Date;
  updatedAt: Date;
}
export type BookingStatus =
  | "pending"
  | "confirmed"
  | "active"
  | "completed"
  | "cancelled";
// ─── Foglalási form adatok ────────────────────────────────────
export interface BookingFormData {
  vehicleId: string;
  startDate: string;
  endDate: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  notes?: string;
}
// ─── Árazás kalkuláció ────────────────────────────────────────
export interface PriceCalculation {
  days: number;
  pricePerDay: number;
  totalPrice: number;
  deposit: number;
  tierLabel: string;
}
// ─── API válasz ───────────────────────────────────────────────
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
