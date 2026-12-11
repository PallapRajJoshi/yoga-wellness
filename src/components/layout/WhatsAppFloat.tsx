import { WhatsAppIcon } from "@/components/shared/SocialIcons";
import { whatsappLink } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_12px_32px_-12px_rgb(0_0_0/0.45)] transition-transform duration-500 ease-[var(--ease-calm)] hover:-translate-y-1 hover:bg-whatsapp-deep md:bottom-8 md:right-8"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
