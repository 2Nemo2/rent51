import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Vehicle } from "@/models/Vehicle";
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    await connectDB();
    const vehicle = await Vehicle.findById(id).lean();
    if (!vehicle) {
      return NextResponse.json(
        { success: false, error: "Jármű nem található" },
        { status: 404 },
      );
    }
    return NextResponse.json({
      success: true,
      data: JSON.parse(JSON.stringify(vehicle)),
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Szerver hiba" },
      { status: 500 },
    );
  }
}
