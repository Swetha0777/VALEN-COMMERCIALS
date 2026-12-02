/**
 * Business WhatsApp click-to-chat configuration and link builder.
 * Completely independent from email links.
 */
export const WHATSAPP_NUMBER = "+919025078762";
export const WHATSAPP_DISPLAY = "+91 90250 78762";
export const WHATSAPP_DIGITS = WHATSAPP_NUMBER.replace(/\D/g, "");

export function buildWhatsAppEnquiryMessage(productName?: string): string {
  if (productName) {
    return `Hello, I am interested in ${productName}. I would like to know more about this product.`;
  }
  return "Hello, I would like to enquire about VELAN COMMERCIALS products.";
}

export function createWhatsAppLink(productName?: string): string {
  const message = buildWhatsAppEnquiryMessage(productName);
  return `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(message)}`;
}

export const getWhatsAppUrl = createWhatsAppLink;
