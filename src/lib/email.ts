/**
 * Business email enquiry configuration and Gmail compose link builders.
 * Completely independent from WhatsApp links.
 */
export const BUSINESS_EMAIL = "velancommercials@gmail.com";

export function buildEmailEnquirySubject(productName?: string): string {
  if (productName) {
    return `Product Enquiry - ${productName}`;
  }
  return "Product Enquiry - VELAN COMMERCIALS";
}

export function buildEmailEnquiryBody(productName?: string): string {
  if (productName) {
    return `Hello, I would like to enquire about ${productName}.`;
  }
  return "Hello, I would like to enquire about VELAN COMMERCIALS products.";
}

/** Direct Gmail compose link addressed to velancommercials@gmail.com ("Email Us"). */
export function createDirectEmailLink(): string {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${BUSINESS_EMAIL}`;
}

/** Prefilled Gmail compose link with dynamic product subject and body ("Send Enquiry"). */
export function createEmailLink(productName?: string): string {
  const subject = buildEmailEnquirySubject(productName);
  const body = buildEmailEnquiryBody(productName);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${BUSINESS_EMAIL}&su=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export const getDirectEmailUrl = createDirectEmailLink;
export const getEmailEnquiryUrl = createEmailLink;
