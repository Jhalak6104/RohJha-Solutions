export const PHONES = [
  { display: "98963 24456", e164: "+919896324456" },
  { display: "94564 25272", e164: "+919456425272" },
] as const;

const waText = encodeURIComponent("Hi RoJha Solutions! I'd like to talk about a project.");
export const WHATSAPP_URL = `https://wa.me/${PHONES[0].e164.slice(1)}?text=${waText}`;
export const CALL_URL = `tel:${PHONES[0].e164}`;
