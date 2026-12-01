import { getWhatsAppUrl } from "../config/whatsapp";
import { WhatsAppIcon } from "./Icons";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/85 backdrop-blur-md border-b border-slate-200/75">
      <div className="mx-auto flex h-[72px] sm:h-[76px] max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          aria-label="Balcarce Seguros - Inicio"
          className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xl"
        >
          <img
            src="/logo.svg"
            alt="Balcarce Seguros"
            className="h-12 w-12 sm:h-[52px] sm:w-[52px] shrink-0 object-contain rounded-xl shadow-2xs"
          />
        </a>

        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#coberturas" className="transition-colors hover:text-[#0B1F3A]">
            Coberturas
          </a>
          <a href="#sobre-mi" className="transition-colors hover:text-[#0B1F3A]">
            Sobre mí
          </a>
          <a href="#companias" className="transition-colors hover:text-[#0B1F3A]">
            Compañías
          </a>
        </nav>

        <a
          href={getWhatsAppUrl("header")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-2 min-h-[40px] text-sm font-semibold text-white shadow-sm shadow-[#2563EB]/20 transition-all duration-200 hover:bg-[#1D4ED8] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>Cotizar</span>
        </a>
      </div>
    </header>
  );
}
