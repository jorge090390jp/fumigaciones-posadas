import { config } from "@/lib/config";

export const buildWhatsAppUrl = (message: string = config.whatsappMessage): string => {
  return `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
};
