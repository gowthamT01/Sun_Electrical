import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, formatINR } from "@/utils/formatCurrency";

export function getWhatsAppEnquiryUrl(message: string): string {
  return buildWhatsAppUrl(siteConfig.contact.whatsappNumber, message);
}

export function getServiceQuoteWhatsAppUrl(
  serviceName: string,
  startingPrice: number
): string {
  return getWhatsAppEnquiryUrl(
    `Hello ${siteConfig.name}, I would like a quote for "${serviceName}" (Starting at ${formatINR(
      startingPrice
    )}) in ${siteConfig.location.city}.`
  );
}
