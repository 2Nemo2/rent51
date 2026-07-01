"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { DayPicker } from "@daypicker/react";
import "@daypicker/react/style.css";
import { format } from "date-fns";
import { hu } from "date-fns/locale";
import { formatHUF, calculatePrice } from "@/lib/utils/pricing";
import type { IVehicle, PriceCalculation } from "@/types";
import { ArrowRight, Loader2, CheckCircle } from "lucide-react";

type Step = "datum" | "adatok" | "osszegzes" | "kesz";

export default function FoglalasPage() {
  const searchParams = useSearchParams();
  const jarmuId = searchParams.get("jarmu");

  const [step, setStep] = useState<Step>("datum");
  const [vehicle, setVehicle] = useState<IVehicle | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({});
  const [priceCalc, setPriceCalc] = useState<PriceCalculation | null>(null);

  const [form, setForm] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    notes: "",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  // Jármű betöltése
  useEffect(() => {
    if (!jarmuId) return;
    setLoading(true);
    fetch(`/api/vehicles/${jarmuId}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setVehicle(data.data);
        else setError("A jármű nem található.");
      })
      .catch(() => setError("Hiba történt a jármű betöltésekor."))
      .finally(() => setLoading(false));
  }, [jarmuId]);

  // Ár újraszámítása dátumváltozáskor
  useEffect(() => {
    if (!vehicle || !dateRange.from || !dateRange.to) {
      setPriceCalc(null);
      return;
    }
    const calc = calculatePrice(vehicle, dateRange.from, dateRange.to);
    setPriceCalc(calc);
  }, [vehicle, dateRange]);

  function validateForm() {
    const errors: Record<string, string> = {};
    if (form.customerName.length < 3)
      errors.customerName = "A név legalább 3 karakter legyen";
    if (!form.customerEmail.includes("@"))
      errors.customerEmail = "Érvénytelen email cím";
    if (form.customerPhone.length < 8)
      errors.customerPhone = "Érvénytelen telefonszám";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit() {
    if (!vehicle || !dateRange.from || !dateRange.to) return;
    setSubmitting(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vehicleId: vehicle._id,
          startDate: dateRange.from.toISOString(),
          endDate: dateRange.to.toISOString(),
          customerName: form.customerName,
          customerEmail: form.customerEmail,
          customerPhone: form.customerPhone,
          notes: form.notes,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStep("kesz");
      } else {
        setError(data.error ?? "Hiba történt a foglalás során.");
      }
    } catch {
      setError("Hiba történt a foglalás során.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <Loader2 className="animate-spin text-brand-600" size={32} />
      </div>
    );
  }

  if (step === "kesz") {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl p-12 max-w-md w-full text-center border border-gray-100 shadow-sm">
          <CheckCircle size={56} className="text-green-500 mx-auto mb-6" />
          <h1 className="font-display text-3xl font-bold text-brand-950 mb-3">
            Foglalás elküldve!
          </h1>
          <p className="text-gray-600 mb-2">
            Köszönjük! Hamarosan felvesszük Önnel a kapcsolatot a megadott
            telefonszámon.
          </p>
          <p className="text-gray-400 text-sm mb-8">
            Visszaigazolót küldtünk a megadott email címre is.
          </p>
          <a
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-brand-600 text-white font-semibold px-8 py-3 rounded-2xl hover:bg-brand-700 transition-colors"
          >
            Vissza a főoldalra
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      {/* Fejléc */}
      <div className="bg-brand-950 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-2">
            Foglalás
          </h1>
          {vehicle && (
            <p className="text-brand-300">
              {vehicle.brand} {vehicle.model} ({vehicle.year})
            </p>
          )}
        </div>
      </div>

      {/* Lépés indikátor */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center gap-3 mb-10">
          {(["datum", "adatok", "osszegzes"] as Step[]).map((s, i) => {
            const labels = ["Dátum", "Adatok", "Összegzés"];
            const stepIndex = ["datum", "adatok", "osszegzes"].indexOf(step);
            const isActive = s === step;
            const isDone = i < stepIndex;
            return (
              <div key={s} className="flex items-center gap-3">
                <div
                  className={`flex items-center gap-2 text-sm font-medium ${
                    isActive
                      ? "text-brand-600"
                      : isDone
                        ? "text-green-600"
                        : "text-gray-400"
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                      isActive
                        ? "bg-brand-600 text-white"
                        : isDone
                          ? "bg-green-100 text-green-600"
                          : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {i + 1}
                  </div>
                  <span className="hidden sm:block">{labels[i]}</span>
                </div>
                {i < 2 && <div className="w-8 h-px bg-gray-200" />}
              </div>
            );
          })}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-5 py-4 mb-6 text-sm">
            {error}
          </div>
        )}

        {/* 1. lépés: Dátum */}
        {step === "datum" && (
          <div className="bg-white rounded-3xl border border-gray-100 p-8">
            <h2 className="font-display text-2xl font-bold text-brand-950 mb-6">
              Mikor szeretné bérelni?
            </h2>

            {!jarmuId && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Jármű kiválasztása
                </label>
                <a
                  href="/autoink"
                  className="inline-flex items-center gap-2 text-brand-600 font-semibold hover:text-brand-700"
                >
                  Menjen a járműlistához
                  <ArrowRight size={16} />
                </a>
              </div>
            )}

            <div className="flex justify-center mb-6">
              <DayPicker
                mode="range"
                selected={{ from: dateRange.from, to: dateRange.to }}
                onSelect={(range) => setDateRange(range ?? {})}
                disabled={{ before: new Date() }}
                locale={hu}
                numberOfMonths={1}
              />
            </div>

            {priceCalc && (
              <div className="bg-brand-50 rounded-2xl p-5 mb-6 border border-brand-100">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-brand-700">
                    {priceCalc.tierLabel}
                  </span>
                  <span className="text-sm text-brand-700">
                    {priceCalc.days} nap
                  </span>
                </div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-600">Napidíj</span>
                  <span className="font-semibold">
                    {formatHUF(priceCalc.pricePerDay)}
                  </span>
                </div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-600">
                    Bérleti díj összesen
                  </span>
                  <span className="font-bold text-brand-700 text-lg">
                    {formatHUF(priceCalc.totalPrice)}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-brand-200 mt-2">
                  <span className="text-sm text-gray-500">
                    Kaució (visszakapja)
                  </span>
                  <span className="text-sm font-medium">
                    {formatHUF(priceCalc.deposit)}
                  </span>
                </div>
              </div>
            )}

            <button
              onClick={() => setStep("adatok")}
              disabled={!dateRange.from || !dateRange.to || !priceCalc}
              className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 disabled:bg-gray-200 disabled:text-gray-400 text-white font-semibold py-4 rounded-2xl transition-colors"
            >
              Tovább az adatokhoz
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* 2. lépés: Adatok */}
        {step === "adatok" && (
          <div className="bg-white rounded-3xl border border-gray-100 p-8">
            <h2 className="font-display text-2xl font-bold text-brand-950 mb-6">
              Személyes adatok
            </h2>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Teljes név *
                </label>
                <input
                  type="text"
                  value={form.customerName}
                  onChange={(e) =>
                    setForm({ ...form, customerName: e.target.value })
                  }
                  placeholder="Kovács János"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-colors"
                />
                {formErrors.customerName && (
                  <p className="text-red-500 text-xs mt-1">
                    {formErrors.customerName}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Email cím *
                </label>
                <input
                  type="email"
                  value={form.customerEmail}
                  onChange={(e) =>
                    setForm({ ...form, customerEmail: e.target.value })
                  }
                  placeholder="kovacs.janos@example.com"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-colors"
                />
                {formErrors.customerEmail && (
                  <p className="text-red-500 text-xs mt-1">
                    {formErrors.customerEmail}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Telefonszám *
                </label>
                <input
                  type="tel"
                  value={form.customerPhone}
                  onChange={(e) =>
                    setForm({ ...form, customerPhone: e.target.value })
                  }
                  placeholder="+36 20 123 4567"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-colors"
                />
                {formErrors.customerPhone && (
                  <p className="text-red-500 text-xs mt-1">
                    {formErrors.customerPhone}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Megjegyzés (opcionális)
                </label>
                <textarea
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Egyéb kérések, megjegyzések..."
                  rows={3}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-colors resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button
                onClick={() => setStep("datum")}
                className="flex-1 border border-gray-200 text-gray-600 font-semibold py-4 rounded-2xl hover:border-gray-300 transition-colors"
              >
                Vissza
              </button>
              <button
                onClick={() => {
                  if (validateForm()) setStep("osszegzes");
                }}
                className="flex-1 flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold py-4 rounded-2xl transition-colors"
              >
                Összegzés
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* 3. lépés: Összegzés */}
        {step === "osszegzes" && vehicle && priceCalc && (
          <div className="bg-white rounded-3xl border border-gray-100 p-8">
            <h2 className="font-display text-2xl font-bold text-brand-950 mb-6">
              Foglalás összegzése
            </h2>

            <div className="space-y-4 mb-8">
              <div className="bg-surface rounded-2xl p-5 border border-gray-100">
                <p className="text-xs text-gray-400 uppercase tracking-widest mb-3">
                  Jármű
                </p>
                <p className="font-bold text-brand-950">
                  {vehicle.brand} {vehicle.model} ({vehicle.year})
                </p>
              </div>

              <div className="bg-surface rounded-2xl p-5 border border-gray-100">
                <p className="text-xs text-gray-400 uppercase tracking-widest mb-3">
                  Időszak
                </p>
                <p className="font-medium text-brand-950">
                  {dateRange.from &&
                    format(dateRange.from, "yyyy. MMMM d.", { locale: hu })}
                  {" – "}
                  {dateRange.to &&
                    format(dateRange.to, "yyyy. MMMM d.", { locale: hu })}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {priceCalc.days} nap · {priceCalc.tierLabel}
                </p>
              </div>

              <div className="bg-surface rounded-2xl p-5 border border-gray-100">
                <p className="text-xs text-gray-400 uppercase tracking-widest mb-3">
                  Ügyfél adatok
                </p>
                <p className="font-medium text-brand-950">
                  {form.customerName}
                </p>
                <p className="text-sm text-gray-500">{form.customerEmail}</p>
                <p className="text-sm text-gray-500">{form.customerPhone}</p>
                {form.notes && (
                  <p className="text-sm text-gray-400 mt-2 italic">
                    {form.notes}
                  </p>
                )}
              </div>

              <div className="bg-brand-50 rounded-2xl p-5 border border-brand-100">
                <p className="text-xs text-brand-600 uppercase tracking-widest mb-3">
                  Fizetendő
                </p>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">
                    Napidíj ({formatHUF(priceCalc.pricePerDay)} ×{" "}
                    {priceCalc.days} nap)
                  </span>
                  <span className="font-bold text-brand-700 text-lg">
                    {formatHUF(priceCalc.totalPrice)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-brand-200">
                  <span className="text-sm text-gray-500">
                    Kaució (visszakapja)
                  </span>
                  <span className="text-sm font-medium">
                    {formatHUF(priceCalc.deposit)}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-gray-400 text-center mb-6">
              A foglalás elküldése után telefonon visszahívjuk a megerősítéshez.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setStep("adatok")}
                className="flex-1 border border-gray-200 text-gray-600 font-semibold py-4 rounded-2xl hover:border-gray-300 transition-colors"
              >
                Vissza
              </button>
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="flex-1 flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 disabled:bg-brand-400 text-white font-semibold py-4 rounded-2xl transition-colors"
              >
                {submitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> Küldés...
                  </>
                ) : (
                  <>
                    Foglalás elküldése <ArrowRight size={18} />
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
