export interface OpeningHours {
  days: string;
  shortDays: string;
  hours: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
}

export interface SiteConfig {
  name: string;
  url: string;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  whatsappMessage: string;
  email: string;
  address: string;
  serviceArea: string[];
  openingHours: OpeningHours[];
  license: string;
  paymentMethods: string[];
  social: {
    facebook: SocialLink;
    instagram: SocialLink;
  };
  mapEmbed?: string;
}

export const config: SiteConfig = {
  name: "Fumigaciones Posadas",
  url: "https://fumigaciones-posadas.vercel.app",
  phone: "+528135771631",
  phoneDisplay: "81 3577 1631",
  whatsapp: "5218135771631",
  whatsappMessage: "Hola, quiero agendar mi inspección.",
  email: "info@fumigacionesposadas.com.mx",
  address: "Monterrey y Área Metropolitana, NL",
  serviceArea: [
    "Monterrey",
    "San Pedro Garza García",
    "Guadalupe",
    "San Nicolás de los Garza",
    "Apodaca",
    "General Escobedo",
    "Pesquería",
    "Juárez",
    "Santa Catarina",
    "García",
    "Santiago",
  ],
  openingHours: [
    { days: "Lunes a viernes", shortDays: "Lun–Vie", hours: "8:00 AM – 6:00 PM" },
    { days: "Sábado", shortDays: "Sáb", hours: "9:00 AM – 8:00 PM" },
  ],
  license: "25 AP 19 039 0531",
  paymentMethods: ["Visa", "Mastercard", "Efectivo", "Transferencia"],
  social: {
    facebook: {
      label: "Facebook",
      handle: "Fumigaciones Posadas",
      url: "https://www.facebook.com/profile.php?id=61577618429967",
    },
    instagram: {
      label: "Instagram",
      handle: "@posadasfumigaciones",
      url: "https://www.instagram.com/posadasfumigaciones/",
    },
  },
};
