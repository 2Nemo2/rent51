import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { formatHUF } from "@/lib/utils/pricing";
import type { IVehicle } from "@/types";
const categoryLabels: Record<string, string> = {
  sedan: "Sedan",
  kombi: "Kombi",
  suv: "SUV",
  kisbusz: "Kisbusz",
  egyeb: "Egyéb",
};
interface VehicleCardProps {
  vehicle: IVehicle;
}
export function VehicleCard({ vehicle }: VehicleCardProps) {
  const lowestTier = [...vehicle.pricingTiers].sort(
    (a, b) => a.pricePerDay - b.pricePerDay,
  )[0];
  const highestTier = [...vehicle.pricingTiers].sort(
    (a, b) => b.pricePerDay - a.pricePerDay,
  )[0];
  return (
    <Link
      href={`/autoink/${vehicle.slug}`}
      className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-brand-200 hover:shadow-xl transition-all duration-300 flex flex-col"
    >
      {/* Kép */}
      <div className="relative aspect-video bg-brand-50 overflow-hidden">
        {vehicle.thumbnailImage ? (
          <Image
            src={vehicle.thumbnailImage}
            alt={`${vehicle.brand} ${vehicle.model}`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-brand-200">
            <svg
              width="80"
              height="80"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            >
              <path d="M19 17H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1l2-3h8l2 3h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2z" />
              <circle cx="8.5" cy="13.5" r="1.5" />
              <circle cx="15.5" cy="13.5" r="1.5" />
            </svg>
          </div>
        )}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-brand-700 text-xs font-semibold px-3 py-1 rounded-full">
          {categoryLabels[vehicle.category] ?? vehicle.category}
        </div>
        {!vehicle.isAvailable && (
          <div className="absolute inset-0 bg-gray-900/60 flex items-center justify-center">
            <span className="bg-white text-gray-800 font-semibold text-sm px-4 py-2 rounded-full">
              Jelenleg nem elérhető
            </span>
          </div>
        )}
      </div>
      {/* Tartalom */}
      <div className="p-6 flex flex-col flex-1">
        <div className="mb-2">
          <h3 className="font-display font-bold text-xl text-brand-950">
            {vehicle.brand} {vehicle.model}
          </h3>
          <p className="text-gray-400 text-sm">{vehicle.year}</p>
        </div>
        {/* Ár */}
        <div className="mt-3 mb-4">
          {lowestTier.pricePerDay === highestTier.pricePerDay ? (
            <div className="text-2xl font-bold text-brand-600">
              {formatHUF(lowestTier.pricePerDay)}
              <span className="text-sm font-normal text-gray-400"> / nap</span>
            </div>
          ) : (
            <div>
              <div className="text-2xl font-bold text-brand-600">
                {formatHUF(lowestTier.pricePerDay)}
                <span className="text-sm font-normal text-gray-400">
                  {" "}
                  / naptól
                </span>
              </div>
              <div className="text-xs text-gray-400 mt-0.5">
                Rövid bérlés: {formatHUF(highestTier.pricePerDay)} / nap
              </div>
            </div>
          )}
        </div>
        {/* Feature chips */}
        {vehicle.features.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {vehicle.features.slice(0, 3).map((f) => (
              <span
                key={f}
                className="text-xs bg-brand-50 text-brand-700 px-2.5 py-1 rounded-full"
              >
                {f}
              </span>
            ))}
            {vehicle.features.length > 3 && (
              <span className="text-xs text-gray-400 px-2.5 py-1">
                +{vehicle.features.length - 3} extra
              </span>
            )}
          </div>
        )}
        {/* Kaució + link */}
        <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
          <span className="text-xs text-gray-400">
            Kaució: {formatHUF(vehicle.deposit)}
          </span>
          <span className="flex items-center gap-1 text-brand-600 text-sm font-semibold group-hover:gap-2 transition-all">
            Részletek
            <ArrowRight size={15} />
          </span>
        </div>
      </div>
    </Link>
  );
}
