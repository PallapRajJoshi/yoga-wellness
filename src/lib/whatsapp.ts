import { site } from "@/data/site";

/** Build a wa.me link with a prefilled message. */
export function whatsappLink(message: string = site.whatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
