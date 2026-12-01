import { useState } from "react";
import { Award, Users, Clock, MapPin } from "lucide-react";

const CREDENTIALS = [
  { icon: Award, label: "Mat. SSN N° 101.757" },
  { icon: Users, label: "+400 asegurados" },
  { icon: Clock, label: "+4 años de experiencia" },
];

export default function About() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="sobre-mi" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center md:grid md:grid-cols-12 md:items-center md:gap-12 md:text-left">
          {/* Foto circular equilibrada */}
          <div className="md:col-span-5 flex justify-center">
            <div className="relative">
              <div className="h-40 w-40 sm:h-48 sm:w-48 md:h-60 md:w-60 overflow-hidden rounded-full border border-slate-200/90 bg-gradient-to-br from-[#0B1F3A] to-[#1E3A6D] p-1 shadow-lg shadow-slate-900/[0.08] ring-4 ring-slate-100">
                {!imgError ? (
                  <img
                    src="/gonzalo.jpg"
                    alt="Gonzalo Balcarce — Productor Asesor de Seguros"
                    onError={() => setImgError(true)}
                    className="h-full w-full rounded-full object-cover"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label="Gonzalo Balcarce — Productor Asesor de Seguros"
                    className="flex h-full w-full flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#0B1F3A] to-[#193766] text-white"
                  >
                    <span className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                      GB
                    </span>
                    <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.2em] text-blue-200/90">
                      PAS Matriculado
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-xs md:absolute md:-bottom-2 md:left-1/2 md:mt-0 md:-translate-x-1/2 md:whitespace-nowrap">
                <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>La Plata • Alcance nacional</span>
              </div>
            </div>
          </div>

          {/* Contenido de presentación */}
          <div className="mt-8 md:col-span-7 md:mt-0">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
              Sobre mí
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
              Gonzalo Balcarce
            </h2>
            <p className="mt-1 text-sm sm:text-base font-medium text-slate-500">
              Productor Asesor de Seguros Matriculado
            </p>

            {/* 3 pastillas visuales con datos clave */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
              {CREDENTIALS.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-[#F8FAFC] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#0B1F3A]"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#2563EB]" />
                  <span>{label}</span>
                </span>
              ))}
            </div>

            <p className="mt-5 text-base leading-relaxed text-slate-600">
              Soy Productor Asesor de Seguros matriculado (habilitado en toda la
              Argentina) y opero desde La Plata con{" "}
              <strong className="font-semibold text-[#0B1F3A]">
                alcance nacional
              </strong>
              , gestionando pólizas de forma{" "}
              <strong className="font-semibold text-[#0B1F3A]">
                100% digital
              </strong>{" "}
              para asegurados de todo el país. Te asesoro de manera directa para
              elegir la cobertura justa, con acompañamiento ágil ante siniestros
              y{" "}
              <strong className="font-semibold text-[#0B1F3A]">
                sin letra chica
              </strong>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
