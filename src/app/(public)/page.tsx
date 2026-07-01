import Link from "next/link";
import { ArrowRight, ShieldCheck, Clock, MapPin, Star } from "lucide-react";
const features = [
  {
    icon: ShieldCheck,
    title: "Mindig biztosított",
    desc: "Minden járművünk teljes körű biztosítással és érvényes műszaki vizsgával rendelkezik.",
  },
  {
    icon: Clock,
    title: "19 év tapasztalat",
    desc: "Honda szakértőként pontosan tudjuk, milyen egy megbízható, jól karbantartott autó.",
  },
  {
    icon: MapPin,
    title: "Ingyenes kiszállítás",
    desc: "Budapesten és vonzáskörzetében az autót az Ön által kért helyre visszük.",
  },
];
const stats = [
  { value: "19", label: "év tapasztalat" },
  { value: "15", label: "jármű a flottában" },
  { value: "100%", label: "Honda szervizelt" },
];
export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center bg-brand-950 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-brand-800/30 rounded-full blur-3xl translate-x-1/3" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-brand-600/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-brand-800/60 border border-brand-700 text-brand-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-8 tracking-wide">
              <Star size={12} fill="currentColor" />
              Budapest és vonzáskörzete · Ingyenes kiszállítás
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-6">
              Megbízható autó,
              <br />
              <span className="text-brand-400">amikor kell.</span>
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed mb-10 max-w-xl">
              19 éves Honda tapasztalattal, mindig szervizelt és tiszta
              járművekkel. Nincs rejtett díj, nincs meglepetés — csak kényelmes
              bérautózás.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/autoink"
                className="inline-flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-400 text-white font-semibold px-8 py-4 rounded-2xl transition-colors text-base"
              >
                Nézze meg járműveinket
                <ArrowRight size={18} />
              </Link>
              <a
                href="tel:+36207736161"
                className="inline-flex items-center justify-center gap-2 border border-brand-700 hover:border-brand-500 text-white font-semibold px-8 py-4 rounded-2xl transition-colors text-base"
              >
                Hívjon minket
              </a>
            </div>
          </div>
          <div className="mt-20 flex flex-wrap gap-12">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-4xl font-bold text-white">
                  {s.value}
                </div>
                <div className="text-sm text-gray-400 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Miért minket? */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <p className="text-brand-600 font-semibold text-sm uppercase tracking-widest mb-3">
              Miért minket válasszon?
            </p>
            <h2 className="font-display text-4xl font-bold text-brand-950">
              Egyszerű, átlátható bérbeadás
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-surface rounded-3xl p-8 border border-gray-100 hover:border-brand-200 hover:shadow-lg transition-all duration-200"
              >
                <div className="w-12 h-12 bg-brand-100 rounded-2xl flex items-center justify-center mb-5">
                  <f.icon size={22} className="text-brand-600" />
                </div>
                <h3 className="font-display font-bold text-lg text-brand-950 mb-2">
                  {f.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Rólunk */}
      <section id="rolunk" className="py-24 bg-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-brand-600 font-semibold text-sm uppercase tracking-widest mb-3">
                Rólunk
              </p>
              <h2 className="font-display text-4xl font-bold text-brand-950 mb-6">
                Nyári Zoltán és a Rent51
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                19 éve foglalkozom Honda járművekkel — szervizként, majd
                bérbeadóként. Pontosan tudom, hogy egy bérelt autóban mire kell
                figyelni: rendszeres szerviz, tisztaság, megbízható műszaki
                állapot.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Nincsenek rejtett díjak. Amit megbeszélünk, az az ár. Ha kérdése
                van, személyesen is elérhető vagyok.
              </p>
              <a
                href="tel:+36207736161"
                className="inline-flex items-center gap-2 text-brand-600 font-semibold hover:text-brand-700 transition-colors"
              >
                Hívjon bizalommal
                <ArrowRight size={16} />
              </a>
            </div>
            <div className="bg-brand-100 rounded-3xl aspect-[4/3] flex items-center justify-center text-brand-300 text-sm">
              Fotó ide kerül
            </div>
          </div>
        </div>
      </section>
      {/* CTA */}
      <section id="kapcsolat" className="py-20 bg-brand-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-4xl font-bold text-white mb-4">
            Készen áll a foglalásra?
          </h2>
          <p className="text-brand-200 mb-10 text-lg">
            Válassza ki a megfelelő járművet és küldje be kérelmét —
            visszahívjuk!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/autoink"
              className="inline-flex items-center justify-center gap-2 bg-white text-brand-700 font-semibold px-8 py-4 rounded-2xl hover:bg-brand-50 transition-colors"
            >
              Járművek megtekintése
              <ArrowRight size={18} />
            </Link>
            <a
              href="tel:+36207736161"
              className="inline-flex items-center justify-center border border-brand-400 text-white font-semibold px-8 py-4 rounded-2xl hover:border-white transition-colors"
            >
              +36 20 773 6161
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
