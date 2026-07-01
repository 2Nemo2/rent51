import { Schema, model, models } from "mongoose";
import type { IBooking } from "@/types";
const BookingSchema = new Schema<IBooking>(
  {
    vehicle: {
      type: Schema.Types.ObjectId,
      ref: "Vehicle",
      required: true,
    },
    vehicleSnapshot: {
      brand: { type: String, required: true },
      model: { type: String, required: true },
      year: { type: Number, required: true },
      licensePlate: { type: String },
    },
    customer: {
      name: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      notes: { type: String },
    },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    totalDays: { type: Number, required: true },
    pricePerDay: { type: Number, required: true },
    totalPrice: { type: Number, required: true },
    deposit: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "confirmed", "active", "completed", "cancelled"],
      default: "pending",
    },
    adminNotes: { type: String },
    confirmedAt: { type: Date },
    cancelledAt: { type: Date },
    cancellationReason: { type: String },
  },
  { timestamps: true },
);
BookingSchema.index({ vehicle: 1, startDate: 1, endDate: 1 });
BookingSchema.index({ status: 1, createdAt: -1 });
export const Booking =
  models.Booking ?? model<IBooking>("Booking", BookingSchema);
