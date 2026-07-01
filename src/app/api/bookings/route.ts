import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Vehicle } from "@/models/Vehicle";
import { Booking } from "@/models/Booking";
import { bookingSchema } from "@/lib/validators";
import { calculatePrice } from "@/lib/utils/pricing";
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    // Validáció
    const parsed = bookingSchema.safeParse(body);
    if (!parsed.success) {
      const errorMessage =
        parsed.error.issues[0]?.message ?? "Érvénytelen adatok";
      return NextResponse.json(
        { success: false, error: errorMessage },
        { status: 400 },
      );
    }
    const {
      vehicleId,
      startDate,
      endDate,
      customerName,
      customerEmail,
      customerPhone,
      notes,
    } = parsed.data;
    await connectDB();
    // Jármű lekérése
    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) {
      return NextResponse.json(
        { success: false, error: "Jármű nem található" },
        { status: 404 },
      );
    }
    if (!vehicle.isAvailable) {
      return NextResponse.json(
        { success: false, error: "Ez a jármű jelenleg nem elérhető" },
        { status: 400 },
      );
    }
    const start = new Date(startDate);
    const end = new Date(endDate);
    // Ütközés ellenőrzés
    const conflict = await Booking.findOne({
      vehicle: vehicleId,
      status: { $in: ["pending", "confirmed", "active"] },
      $or: [{ startDate: { $lt: end }, endDate: { $gt: start } }],
    });
    if (conflict) {
      return NextResponse.json(
        {
          success: false,
          error: "Ez az időszak már foglalt, kérjük válasszon másik dátumot",
        },
        { status: 409 },
      );
    }
    // Ár kiszámítása
    const priceCalc = calculatePrice(vehicle.toObject(), start, end);
    if (!priceCalc) {
      return NextResponse.json(
        { success: false, error: "Nem sikerült kiszámítani az árat" },
        { status: 400 },
      );
    }
    // Foglalás létrehozása
    const booking = await Booking.create({
      vehicle: vehicleId,
      vehicleSnapshot: {
        brand: vehicle.brand,
        model: vehicle.model,
        year: vehicle.year,
        licensePlate: vehicle.licensePlate,
      },
      customer: {
        name: customerName,
        email: customerEmail,
        phone: customerPhone,
        notes,
      },
      startDate: start,
      endDate: end,
      totalDays: priceCalc.days,
      pricePerDay: priceCalc.pricePerDay,
      totalPrice: priceCalc.totalPrice,
      deposit: priceCalc.deposit,
      status: "pending",
    });
    return NextResponse.json({
      success: true,
      data: JSON.parse(JSON.stringify(booking)),
    });
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json(
      { success: false, error: "Szerver hiba, kérjük próbálja újra" },
      { status: 500 },
    );
  }
}
