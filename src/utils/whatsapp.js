export const WHATSAPP_NUMBER = '96892263319';
export const WHATSAPP_DISPLAY = '+968 9226 3319';

export function getWhatsAppUrl(message) {
  const defaultMsg =
    "Hi AMA Beauty by Amani! 💗 I'd love to know more about your vegan & cruelty-free collection.";
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}
