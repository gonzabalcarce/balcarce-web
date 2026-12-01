import { getWhatsAppUrl } from "../config/whatsapp";
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from "./Icons";

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/balcarceseguros/",
    icon: InstagramIcon,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/seguros.gbalcarce",
    icon: FacebookIcon,
  },
  {
    name: "WhatsApp",
    href: getWhatsAppUrl("footer"),
    icon: WhatsAppIcon,
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1F3A] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 text-center sm:flex-row sm:text-left">
          <div className="flex flex-col items-center sm:items-start">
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
            <p className="mt-3 text-sm text-slate-300">
              Productor Asesor de Seguros • Mat. SSN N° 101.757
            </p>
            <p className="mt-0.5 text-xs text-slate-400">
              Desde La Plata para toda la Argentina • Atención 100% digital
            </p>
          </div>

          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-all duration-200 hover:border-white/35 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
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
