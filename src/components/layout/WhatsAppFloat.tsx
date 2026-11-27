import { FaWhatsapp } from "react-icons/fa6";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const WhatsAppFloat = () => {
  
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Cotiza gratis por WhatsApp"
      className="fixed right-4 bottom-4 z-30 inline-flex size-14 items-center justify-center rounded-full bg-accent text-navy-950 shadow-[0_10px_24px_-8px_rgb(14_27_51/0.55)] transition-colors hover:bg-accent-hover md:right-6 md:bottom-6"
    >
      <FaWhatsapp aria-hidden="true" className="size-7" />
    </a>
  );
};
