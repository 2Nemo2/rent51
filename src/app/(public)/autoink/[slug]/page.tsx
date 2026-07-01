import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Check, ArrowRight } from "lucide-react";
import { connectDB } from "@/lib/db/connect";
import { Vehicle } from "@/models/Vehicle";
import { formatHUF } from "@/lib/utils/pricing";
import type { IVehicle } from "@/types";
import type { Metadata } from "next";
interface PageProps {
  params: Promise<{ slug: string }>;
}
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  await connectDB();
  const vehicle = (await Vehicle.findOne({ slug }).lean()) as IVehicle | null;
  if (!vehicle) return { title: "Jármű nem található" };
  return {
    title: `${vehicle.brand} ${vehicle.model} (${vehicle.year})`,
    description: vehicle.description,
  };
}
export default async function VehicleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  await connectDB();
  const raw = await Vehicle.findOne({ slug }).lean();
  if (!raw) notFound();
  const vehicle = JSON.parse(JSON.stringify(raw)) as IVehicle;
  const sortedTiers = [...vehicle.pricingTiers].sort(
    (a, b) => a.minDays - b.minDays,
  );
  return (
    <div className="min-h-screen bg-surface">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <Link
          href="/autoink"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand-600 transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          Vissza a járművekhez
        </Link>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Bal: kép */}
          <div>
            <div className="relative aspect-[4/3] bg-brand-50 rounded-3xl overflow-hidden mb-3">
              {vehicle.thumbnailImage ? (
                <Image
                  src={vehicle.thumbnailImage}
                  alt={`${vehicle.brand} ${vehicle.model}`}
                  fill
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-brand-200">
                  <svg
                    width="100"
                    height="100"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.8"
                  >
                    <path d="M19 17H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1l2-3h8l2 3h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2z" />
                    <circle cx="8.5" cy="13.5" r="1.5" />
                    <circle cx="15.5" cy="13.5" r="1.5" />
                  </svg>
                </div>
              )}
            </div>
            {vehicle.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {vehicle.images.map((img, i) => (
                  <div
                    key={i}
                    className="relative w-20 h-16 rounded-xl overflow-hidden shrink-0 border-2 border-transparent hover:border-brand-400 transition-colors cursor-pointer"
                  >
                    <Image
                      src={img}
                      alt={`Kép ${i + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
          {/* Jobb: adatok */}
          <div>
            <p className="text-brand-600 font-semibold text-sm uppercase tracking-widest mb-2">
              {vehicle.year} · {vehicle.category}
            </p>
            <h1 className="font-display text-4xl font-bold text-brand-950 mb-4">
              {vehicle.brand} {vehicle.model}
            </h1>
            {vehicle.description && (
              <p className="text-gray-600 leading-relaxed mb-8">
                {vehicle.description}
              </p>
            )}
            {/* Árazás */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden mb-6">
              <div className="px-5 py-3 border-b border-gray-100 bg-surface">
                <h2 className="font-semibold text-sm text-gray-700">
                  Napidíjak
                </h2>
              </div>
              <div className="divide-y divide-gray-100">
                {sortedTiers.map((tier, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between px-5 py-3.5"
                  >
                    <span className="text-sm text-gray-600">
                      {tier.maxDays === null
                        ? `${tier.minDays}+ nap`
                        : `${tier.minDays}–${tier.maxDays} nap`}
                    </span>
                    <span className="font-bold text-brand-700">
                      {formatHUF(tier.pricePerDay)}
                      <span className="font-normal text-gray-400 text-xs">
                        {" "}
                        / nap
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
            {/* Kaució */}
            <div className="flex items-center justify-between bg-amber-50 border border-amber-100 rounded-xl px-5 py-3 mb-8 text-sm">
              <span className="text-amber-700">Kaució (visszakapja)</span>
              <span className="font-bold text-amber-800">
                {formatHUF(vehicle.deposit)}
              </span>
            </div>
            {/* Felszereltség */}
            {vehicle.features.length > 0 && (
              <div className="mb-8">
                <h2 className="font-semibold text-sm text-gray-700 mb-3">
                  Felszereltség
                </h2>
                <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                  {vehicle.features.map((f) => (
                    <div
                      key={f}
                      className="flex items-center gap-2 text-sm text-gray-600"
                    >
                      <Check size={14} className="text-brand-500 shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            )}
            {/* CTA */}
            {vehicle.isAvailable ? (
              <Link
                href={`/foglalas?jarmu=${vehicle._id}`}
                className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold py-4 rounded-2xl transition-colors text-base"
              >
                Foglaljon most
                <ArrowRight size={18} />
              </Link>
            ) : (
              <div className="w-full text-center py-4 rounded-2xl bg-gray-100 text-gray-500 font-semibold">
                Jelenleg nem elérhető
              </div>
            )}
            <p className="text-center text-xs text-gray-400 mt-3">
              A foglalás kérelem alapú — visszahívjuk megerősítéshez
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
