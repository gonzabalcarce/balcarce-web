import { getWhatsAppUrl } from "../config/whatsapp";
import { WhatsAppIcon } from "./Icons";

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl("floating")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chatear por WhatsApp con Balcarce Seguros"
      title="Consultar por WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#0B1F3A]/25 ring-2 ring-white transition-all duration-200 hover:scale-105 hover:bg-[#1EBE5D] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
