import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa6";
import { PiClock } from "react-icons/pi";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { config } from "@/lib/config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const FinalCta = () => {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section id="contacto" aria-labelledby="final-cta-title" className="relative overflow-hidden bg-navy-950 text-white">
      <div className="lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="mx-auto w-full max-w-7xl px-5 py-20 md:px-8 md:py-28 lg:mr-0 lg:max-w-176 lg:pr-16">
          <h2 id="final-cta-title" className="font-display text-5xl leading-[1.02] font-black uppercase md:text-6xl lg:text-7xl">
            ¿Lo quieres resolver ya? <span className="text-accent">Escríbenos</span> por WhatsApp
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-navy-100">
            Agenda tu inspección: cotización clara y atención directa en Monterrey y área metropolitana.</p>

          <ButtonLink href={whatsappUrl} external size="lg" className="mt-9 text-center leading-snug">
            <FaWhatsapp aria-hidden="true" className="size-6 shrink-0" />
            Pedir inspección por WhatsApp
          </ButtonLink>

          <dl className="mt-10 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-2">
            <div>
              <dt className="font-heading text-sm font-bold tracking-[0.08em] text-navy-200 uppercase">WhatsApp</dt>
              <dd className="mt-2">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-display text-3xl font-black tracking-[0.01em] transition-colors hover:text-accent">
                  {config.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-heading flex items-center gap-2 text-sm font-bold tracking-[0.08em] text-navy-200 uppercase">
                <PiClock aria-hidden="true" className="size-4" />
                Horario de atención
              </dt>
              {config.openingHours.map((schedule) => (
                <dd key={schedule.days} className="mt-2 text-navy-100">
                  <span className="font-semibold text-white">{schedule.days}:</span> {schedule.hours}
                </dd>
              ))}
            </div>
          </dl>
        </div>

        <figure className="relative aspect-4/3 sm:aspect-video lg:aspect-auto">
          <Image
            src="/images/camioneta-casa-cerca.jpg"
            alt="Camioneta rotulada de Fumigaciones Posadas estacionada frente a una casa"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover object-[30%_50%]"
          />
        </figure>
      </div>
    </section>
  );
};
