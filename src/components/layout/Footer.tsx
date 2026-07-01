import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
export function Footer() {
  return (
    <footer className="bg-brand-950 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <div className="font-display font-bold text-2xl tracking-tight mb-3">
            Rent<span className="text-brand-400">51</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            19 éves Honda tapasztalattal, mindig szervizelt és tiszta autókkal
            várjuk ügyfeleinket Budapesten.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-sm uppercase tracking-widest text-gray-400 mb-4">
            Navigáció
          </h3>
          <ul className="space-y-2">
            {[
              { href: "/autoink", label: "Járműveink" },
              { href: "/foglalas", label: "Foglalás" },
              { href: "/#rolunk", label: "Rólunk" },
              { href: "/#kapcsolat", label: "Kapcsolat" },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-sm uppercase tracking-widest text-gray-400 mb-4">
            Elérhetőség
          </h3>
          <ul className="space-y-3">
            <li>
              <a
                href="tel:+36207736161"
                className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors"
              >
                <Phone size={15} className="text-brand-400 shrink-0" />
                +36 20 773 6161
              </a>
            </li>
            <li>
              <a
                href="mailto:info@rent51.hu"
                className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors"
              >
                <Mail size={15} className="text-brand-400 shrink-0" />
                info@rent51.hu
              </a>
            </li>
            <li className="flex items-start gap-3 text-sm text-gray-400">
              <MapPin size={15} className="text-brand-400 shrink-0 mt-0.5" />
              <span>
                Budapest és vonzáskörzete
                <br />
                Ingyenes kiszállítással
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-brand-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <span>
            © {new Date().getFullYear()} Rent51 – Minden jog fenntartva
          </span>
          <span>Nyári Zoltán E.V.</span>
        </div>
      </div>
    </footer>
  );
}
