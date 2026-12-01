import { useState } from "react";
import {
  Car,
  ShieldCheck,
  Building2,
  ChevronDown,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { getWhatsAppUrl } from "../config/whatsapp";

const COVERAGES = [
  {
    id: "vehiculos",
    title: "Vehículos y Movilidad",
    summary: "Autos, Motos, Bicicletas y Monopatines eléctricos.",
    icon: Car,
    ctaLabel: "Cotizar vehículo",
    whatsappKey: "vehiculos",
    details: [
      "Responsabilidad Civil, Terceros Completo y Todo Riesgo.",
      "Motos con cobertura de robo, incendio y auxilio mecánico.",
      "Bicicletas y monopatines eléctricos frente a robo y daños.",
    ],
  },
  {
    id: "personas",
    title: "Personas y Actividad Laboral",
    summary:
      "Accidentes Personales, Asistencia al Viajero, Caución, Salud y Protección Personal.",
    icon: ShieldCheck,
    ctaLabel: "Cotizar cobertura",
    whatsappKey: "personas",
    details: [
      "Accidentes Personales con cláusula de no repetición en el día.",
      "Asistencia al Viajero: cobertura médica nacional e internacional, pérdida de equipaje y atención 24/7.",
      "Caución para alquileres, obras y garantías contractuales.",
      "Salud y protección económica para trabajadores independientes.",
    ],
  },
  {
    id: "hogar-comercios",
    title: "Hogar, Comercios y Otros",
    summary:
      "Hogar, Comercios, Empresas, RC Profesional, Mascotas y Embarcaciones.",
    icon: Building2,
    ctaLabel: "Consultar",
    whatsappKey: "hogarComercios",
    details: [
      "Combinado Familiar: incendio, robo, cristales y electrodomésticos.",
      "Integral de Comercio, oficinas, consorcios y pymes.",
      "RC Profesional, cuidado de mascotas y embarcaciones de placer.",
    ],
  },
];

export default function Coverages() {
  const [openCards, setOpenCards] = useState({});

  const toggleCard = (id) => {
    setOpenCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="coberturas"
      className="bg-[#F8FAFC] py-16 sm:py-20 lg:py-24 border-y border-slate-200/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
            Soluciones a medida
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
            Coberturas
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Seleccioná el rubro que necesitás proteger y recibí opciones claras
            para comparar en minutos.
          </p>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {COVERAGES.map((item) => {
            const Icon = item.icon;
            const isOpen = Boolean(openCards[item.id]);

            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/30 hover:shadow-lg hover:shadow-slate-900/[0.06]"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] ring-1 ring-blue-100/80 transition-colors duration-200 group-hover:bg-[#2563EB] group-hover:text-white">
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-5 text-xl font-bold tracking-tight text-[#0B1F3A]">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                    {item.summary}
                  </p>

                  {/* Acordeón desplegable limpio para no sobrecargar móvil */}
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => toggleCard(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`details-${item.id}`}
                      className="inline-flex items-center gap-1.5 py-1.5 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-md cursor-pointer"
                    >
                      <span>{isOpen ? "Ocultar detalle" : "Ver detalle"}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div
                      id={`details-${item.id}`}
                      className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <ul className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-sm text-slate-600">
                          {item.details.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2 leading-snug"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href={getWhatsAppUrl(item.whatsappKey)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-[#0B1F3A] px-4 py-3.5 min-h-[48px] text-sm font-semibold text-white transition-all duration-200 hover:bg-[#2563EB] hover:border-[#2563EB] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
