import { Shield } from "lucide-react";
import { INSURERS } from "../data/insurers";

function InsurerLogoCard({ insurer }) {
  return (
    <div
      tabIndex={0}
      aria-label={insurer.name}
      className="group flex h-20 sm:h-24 w-48 sm:w-56 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white px-3 py-2 shadow-2xs transition-all duration-300 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 hover:border-slate-300 hover:shadow-sm focus:grayscale-0 focus:opacity-100 focus:outline-none"
    >
      {insurer.logoSrc ? (
        <div className="flex h-14 sm:h-16 w-full items-center justify-center">
          <img
            src={insurer.logoSrc}
            alt={insurer.name}
            style={{ transform: `translateY(${insurer.offsetY || 0}px)` }}
            className={`block w-auto object-contain mix-blend-multiply ${
              insurer.sizeClass ||
              "max-h-12 sm:max-h-14 max-w-[160px] sm:max-w-[188px]"
            }`}
          />
        </div>
      ) : (
        <div className="flex items-center gap-2.5 select-none">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-300"
            style={{ backgroundColor: `${insurer.accent}18`, color: insurer.accent }}
          >
            <Shield className="h-4 w-4" strokeWidth={2.2} />
          </span>
          <div className="flex flex-col leading-none">
            <span
              className="text-xs sm:text-[13px] font-extrabold tracking-wider"
              style={{ color: insurer.accent }}
            >
              {insurer.shortLabel}
            </span>
            <span className="mt-0.5 text-[10px] font-medium tracking-wide text-slate-400">
              LOGO ASEGURADORA
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Insurers() {
  const repeatedInsurers = [...INSURERS, ...INSURERS];

  return (
    <section
      id="companias"
      className="bg-[#F8FAFC] py-14 sm:py-18 border-t border-slate-200/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
            Respaldo garantizado
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
            Compañías con las que operamos
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            Cotizamos y comparamos entre aseguradoras de primera línea
            habilitadas por la SSN.
          </p>
        </div>
      </div>

      {/* Cinta animada infinita sin overflow horizontal */}
      <div className="marquee-wrapper relative mt-9 sm:mt-11 w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-24 bg-gradient-to-r from-[#F8FAFC] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-24 bg-gradient-to-l from-[#F8FAFC] to-transparent"
        />

        <div className="animate-marquee gap-4 sm:gap-5 px-2">
          {repeatedInsurers.map((insurer, index) => (
            <InsurerLogoCard
              key={`${insurer.id}-${index}`}
              insurer={insurer}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
