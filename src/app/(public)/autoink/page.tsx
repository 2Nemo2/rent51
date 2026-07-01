import { connectDB } from "@/lib/db/connect";
import { Vehicle } from "@/models/Vehicle";
import { VehicleCard } from "@/components/vehicles/VehicleCard";
import type { IVehicle } from "@/types";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Járműveink",
  description:
    "Fedezze fel Honda flottánkat – sedantól SUV-ig, mindig szervizelt állapotban.",
};
const categories = [
  { value: "", label: "Mind" },
  { value: "sedan", label: "Sedan" },
  { value: "kombi", label: "Kombi" },
  { value: "suv", label: "SUV" },
  { value: "kisbusz", label: "Kisbusz" },
];
interface PageProps {
  searchParams: Promise<{ kategoria?: string }>;
}
export default async function AutoinkPage({ searchParams }: PageProps) {
  const { kategoria } = await searchParams;
  await connectDB();
  const query: Record<string, unknown> = {};
  if (kategoria && kategoria !== "") {
    query.category = kategoria;
  }
  const rawVehicles = await Vehicle.find(query).sort({ createdAt: -1 }).lean();
  const vehicles = JSON.parse(JSON.stringify(rawVehicles)) as IVehicle[];
  return (
    <div className="min-h-screen bg-surface">
      <div className="bg-brand-950 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="text-brand-400 font-semibold text-sm uppercase tracking-widest mb-3">
            Flottánk
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">
            Válassza ki az Önnek
            <br />
            megfelelő járművet
          </h1>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => {
            const isActive = (kategoria ?? "") === cat.value;
            return (
              <a
                key={cat.value}
                href={
                  cat.value ? `/autoink?kategoria=${cat.value}` : "/autoink"
                }
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-brand-600 text-white"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-brand-300 hover:text-brand-600"
                }`}
              >
                {cat.label}
              </a>
            );
          })}
        </div>
        {vehicles.length === 0 ? (
          <div className="text-center py-24 text-gray-400">
            <p className="text-lg">
              Ebben a kategóriában jelenleg nincs elérhető jármű.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {vehicles.map((vehicle) => (
              <VehicleCard key={vehicle._id} vehicle={vehicle} />
            ))}
          </div>
        )}
        <div className="mt-16 bg-white rounded-3xl border border-gray-100 p-8 text-center">
          <p className="text-gray-600 mb-2">
            Nem találja, amit keres? Hívjon minket és segítünk!
          </p>
          <a
            href="tel:+36207736161"
            className="text-brand-600 font-semibold hover:text-brand-700 transition-colors"
          >
            +36 20 773 6161
          </a>
        </div>
      </div>
    </div>
  );
}
