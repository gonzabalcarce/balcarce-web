import { ArrowDown } from "lucide-react";
import { getWhatsAppUrl } from "../config/whatsapp";
import { WhatsAppIcon } from "./Icons";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-white pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-24 lg:pb-28"
    >
      {/* Sutil acento radial decorativo contenido para evitar overflow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-72 max-w-3xl rounded-full bg-gradient-to-b from-[#2563EB]/[0.07] via-[#2563EB]/[0.03] to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/70 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#0B1F3A] mb-6 sm:mb-7">
          <span className="h-2 w-2 rounded-full bg-[#2563EB] shrink-0" />
          <span>Gestión 100% Digital • Todo el país</span>
        </div>

        <h1 className="mx-auto max-w-3xl text-[2rem] leading-[1.12] sm:text-5xl sm:leading-[1.1] lg:text-[3.5rem] font-extrabold tracking-tight text-[#0B1F3A]">
          Cotizá y emití tu seguro en minutos.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600">
          Comparamos coberturas y precios entre las principales aseguradoras de
          primera línea del país para darte la mejor opción para tu auto, moto,
          comercio o actividad independiente.
        </p>

        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
          <a
            href={getWhatsAppUrl("hero")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#2563EB] px-6 py-4 min-h-[54px] text-base font-semibold text-white shadow-md shadow-[#2563EB]/25 transition-all duration-200 hover:bg-[#1D4ED8] hover:shadow-lg hover:shadow-[#2563EB]/30 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span>Cotizar por WhatsApp</span>
          </a>

          <a
            href="#coberturas"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-4 min-h-[54px] text-base font-semibold text-[#0B1F3A] transition-all duration-200 hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            <span>Ver coberturas</span>
            <ArrowDown className="w-4 h-4 text-slate-500" />
          </a>
        </div>
      </div>
    </section>
  );
}
