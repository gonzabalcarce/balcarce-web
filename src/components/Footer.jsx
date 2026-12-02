import { getWhatsAppUrl } from "../config/whatsapp";
import { WhatsAppIcon } from "./Icons";

const FOOTER_NAV = [
  { label: "Inicio", href: "#inicio" },
  { label: "Coberturas", href: "#coberturas" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Compañías", href: "#companias" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1F3A] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:items-center md:justify-between md:text-left">
          {/* Marca y datos institucionales */}
          <div className="flex flex-col items-center md:items-start">
            <a
              href="#inicio"
              aria-label="Balcarce Seguros - Inicio"
              className="inline-flex items-center rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <img
                src="/logo.svg"
                alt="Balcarce Seguros"
                className="h-14 w-14 sm:h-16 sm:w-16 object-contain rounded-2xl ring-1 ring-white/20 shadow-sm"
              />
            </a>
            <p className="mt-3 text-sm font-medium text-slate-200">
              Productor Asesor de Seguros • Mat. SSN N° 101.757
            </p>
            <p className="mt-0.5 text-xs text-slate-400">
              Desde La Plata para toda la Argentina • Atención 100% digital
            </p>
          </div>

          {/* Enlaces internos */}
          <nav
            aria-label="Navegación del pie de página"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-sm font-medium text-slate-300"
          >
            {FOOTER_NAV.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className="transition-colors duration-200 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-sm"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Acceso directo a WhatsApp */}
          <div className="flex items-center justify-center md:justify-end">
            <a
              href={getWhatsAppUrl("footer")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contactar por WhatsApp con Balcarce Seguros"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-2.5 min-h-[44px] text-sm font-medium text-white transition-all duration-200 hover:border-white/40 hover:bg-white/15 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
              <span>WhatsApp directo</span>
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-center text-xs text-slate-400 sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>© {currentYear} Balcarce Seguros. Todos los derechos reservados.</p>
          <p className="mt-1 sm:mt-0">
            Superintendencia de Seguros de la Nación — Matrícula N° 101.757
          </p>
        </div>
      </div>
    </footer>
  );
}
