export const WHATSAPP_NUMBER = "5492213564764";

export const WHATSAPP_MESSAGES = {
  header:
    "Hola Gonzalo, quiero cotizar un seguro con Balcarce Seguros. ¿Me podés asesorar?",
  hero:
    "Hola Gonzalo, vengo desde la web de Balcarce Seguros y quiero cotizar un seguro en minutos.",
  vehiculos:
    "Hola Gonzalo, quiero cotizar un seguro para mi vehículo (auto / moto / movilidad).",
  personas:
    "Hola Gonzalo, quiero consultar y cotizar una cobertura para Personas (Accidentes Personales, Asistencia al Viajero, Caución o Salud).",
  hogarComercios:
    "Hola Gonzalo, quiero consultar por una cobertura para hogar, comercio u otro riesgo.",
  floating:
    "Hola Gonzalo, tengo una consulta sobre seguros. ¿Podemos hablar?",
  footer:
    "Hola Gonzalo, te escribo desde la web de Balcarce Seguros.",
};

/**
 * Genera un enlace de WhatsApp (wa.me) con mensaje prearmado codificado.
 * @param {keyof typeof WHATSAPP_MESSAGES | string} keyOrMessage
 * @returns {string}
 */
export function getWhatsAppUrl(keyOrMessage = "hero") {
  const cleanNumber = WHATSAPP_NUMBER.replace(/[\s+()-]/g, "");
  const message =
    WHATSAPP_MESSAGES[keyOrMessage] ??
    (typeof keyOrMessage === "string" && keyOrMessage.trim().length > 0
      ? keyOrMessage
      : WHATSAPP_MESSAGES.hero);

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
