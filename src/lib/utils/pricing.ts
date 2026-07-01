import { differenceInCalendarDays } from "date-fns";
import type { IVehicle, PriceCalculation, PricingTier } from "@/types";
/**
 * Megkeresi a megfelelő árazási sávot a napok száma alapján.
 */
export function findPricingTier(
  tiers: PricingTier[],
  days: number,
): PricingTier | null {
  if (!tiers || tiers.length === 0) return null;
  const sorted = [...tiers].sort((a, b) => b.minDays - a.minDays);
  for (const tier of sorted) {
    if (days >= tier.minDays) {
      if (tier.maxDays === null || days <= tier.maxDays) {
        return tier;
      }
    }
  }
  return sorted[sorted.length - 1];
}
/**
 * Árazás kiszámítása egy adott járműre és időszakra.
 */
export function calculatePrice(
  vehicle: IVehicle,
  startDate: Date,
  endDate: Date,
): PriceCalculation | null {
  const days = differenceInCalendarDays(endDate, startDate);
  if (days <= 0) return null;
  const tier = findPricingTier(vehicle.pricingTiers, days);
  if (!tier) return null;
  const tierLabel =
    tier.maxDays === null
      ? `${tier.minDays}+ napos bérlés`
      : tier.minDays === tier.maxDays
        ? `${tier.minDays} napos bérlés`
        : `${tier.minDays}–${tier.maxDays} napos bérlés`;
  return {
    days,
    pricePerDay: tier.pricePerDay,
    totalPrice: days * tier.pricePerDay,
    deposit: vehicle.deposit,
    tierLabel,
  };
}
/**
 * Formázott HUF összeg, pl. 12 000 Ft
 */
export function formatHUF(amount: number): string {
  return new Intl.NumberFormat("hu-HU", {
    style: "currency",
    currency: "HUF",
    maximumFractionDigits: 0,
  }).format(amount);
}
