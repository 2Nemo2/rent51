import mongoose, { Schema, model, models } from "mongoose";
import type { IVehicle } from "@/types";
const PricingTierSchema = new Schema(
  {
    minDays: { type: Number, required: true },
    maxDays: { type: Number, default: null },
    pricePerDay: { type: Number, required: true },
  },
  { _id: false },
);
const VehicleSchema = new Schema<IVehicle>(
  {
    slug: { type: String, required: true, unique: true },
    brand: { type: String, required: true },
    model: { type: String, required: true },
    year: { type: Number, required: true },
    category: {
      type: String,
      enum: ["sedan", "kombi", "suv", "kisbusz", "egyeb"],
      required: true,
    },
    description: { type: String, default: "" },
    features: [{ type: String }],
    images: [{ type: String }],
    thumbnailImage: { type: String, default: "" },
    deposit: { type: Number, required: true },
    pricingTiers: { type: [PricingTierSchema], required: true },
    isAvailable: { type: Boolean, default: true },
    licensePlate: { type: String },
  },
  { timestamps: true },
);
export const Vehicle =
  models.Vehicle ?? model<IVehicle>("Vehicle", VehicleSchema);
