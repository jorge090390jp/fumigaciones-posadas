import Image from "next/image";
import type { IconType } from "react-icons";
import { FaWhatsapp } from "react-icons/fa6";
import { PiDropSlash, PiFlask, PiPawPrint, PiSealCheck } from "react-icons/pi";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { config } from "@/lib/config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface TrustBadge {
  icon: IconType;
  title: string;
  detail: string;
}

const titleLines = ["Inspección", "y garantía", "por escrito", "contra plagas", "en Monterrey"];

const trustBadges: TrustBadge[] = [
  { icon: PiSealCheck, title: "Licencia Sanitaria", detail: config.license },
  { icon: PiFlask, title: "Productos registrados", detail: "ante COFEPRIS" },
  { icon: PiDropSlash, title: "Sin olor ni manchas", detail: "en muebles y pisos" },
  { icon: PiPawPrint, title: "Seguro para niños", detail: "y mascotas" },
];

export const Hero = () => {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden bg-navy-900 text-white">
      <div className="lg:grid lg:min-h-[calc(100svh-7rem-5.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
        <div className="mx-auto flex w-full max-w-7xl flex-col justify-center px-5 pt-12 pb-12 md:px-8 lg:mr-0 lg:max-w-184 lg:py-10 lg:pr-12">
          <h1 id="hero-title" className="font-display text-[2.85rem] leading-[0.92] font-black tracking-[0.005em] uppercase sm:text-6xl lg:text-[4.1rem] xl:text-[4.6rem]">
            {titleLines.map((line, index) => (
              <span key={line} className="animate-mask-rise block" style={{ animationDelay: `${index * 70}ms` }}>
                {line}{" "}
              </span>
            ))}
          </h1>

          <p className="animate-settle-in mt-6 max-w-136 text-lg leading-relaxed text-navy-100 [animation-delay:420ms]">
            Un técnico revisa tu casa o negocio sin costo y te deja una propuesta por escrito.
          </p>

          <div className="animate-settle-in mt-8 flex flex-col gap-4 [animation-delay:520ms] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7">
            <ButtonLink href={buildWhatsAppUrl()} external size="lg" className="text-center leading-snug sm:whitespace-nowrap">
              <FaWhatsapp aria-hidden="true" className="size-6" />
              Pedir cotización por WhatsApp
            </ButtonLink>
          </div>
        </div>

        <figure className="relative aspect-4/3 overflow-hidden sm:aspect-video lg:aspect-auto">
          <Image
            src="/images/camioneta-casa-perfil.jpg"
            alt="Camioneta rotulada de Fumigaciones Posadas estacionada frente a una casa"
            fill
            priority
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="animate-photo-settle object-cover object-[72%_50%] lg:object-[95%_60%]"
          />
        </figure>
      </div>

      <ul className="grid grid-cols-2 border-t border-white/10 bg-navy-950 lg:grid-cols-4">
        {trustBadges.map((badge) => {
          const Icon = badge.icon;

          return (
            <li key={badge.title} className="flex items-center gap-2.5 border-white/10 px-4 py-4 sm:gap-3 sm:px-5 sm:py-5 odd:border-r max-lg:nth-[-n+2]:border-b md:px-8 lg:border-r lg:last:border-r-0">
              <Icon aria-hidden="true" className="size-6 shrink-0 text-accent sm:size-7" />
              <p className="leading-tight">
                <span className="font-heading block text-base font-bold tracking-[0.03em] uppercase md:text-lg">{badge.title}</span>
                <span className="text-[0.8rem] whitespace-nowrap text-navy-200 sm:text-sm">{badge.detail}</span>
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
