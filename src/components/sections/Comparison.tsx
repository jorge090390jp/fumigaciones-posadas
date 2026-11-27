"use client";

import { motion, useReducedMotion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa6";
import { PiCheckBold, PiXBold } from "react-icons/pi";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface ComparisonRow {
  aspect: string;
  traditional: string;
  posadas: string;
}

const rows: ComparisonRow[] = [
  { aspect: "Olor", traditional: "Fuerte y penetrante", posadas: "Sin olor molesto" },
  { aspect: "Niños y mascotas", traditional: "Riesgo de irritación", posadas: "Productos seguros para personas y mascotas" },
  { aspect: "Muebles y pisos", traditional: "Pueden quedar manchados", posadas: "Sin manchas" },
  { aspect: "Productos", traditional: "Sin registro a la vista", posadas: "Registrados ante COFEPRIS, biodegradables" },
  { aspect: "Garantía", traditional: "De palabra", posadas: "Por escrito: 3, 6 o 12 meses" },
  { aspect: "Documentos", traditional: "Ninguno", posadas: "Certificado, HDS, fichas técnicas y reporte digital" },
];

const easeOut = [0.16, 1, 0.3, 1] as const;

export const Comparison = () => {
  const shouldReduceMotion = useReducedMotion() ?? false;

  const rowMotion = (index: number) => {
    return {
      initial: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.6 },
      transition: { duration: shouldReduceMotion ? 0.2 : 0.5, delay: shouldReduceMotion ? 0 : index * 0.06, ease: easeOut },
    };
  };

  return (
    <section id="comparativa" aria-labelledby="comparison-title" className="bg-paper py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="comparison-title" className="font-display text-5xl leading-[1.08] font-black text-navy-900 uppercase md:text-6xl">
            ¿Qué cambia frente a una fumigación tradicional?
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-muted">Lo que te entregamos y lo que no vas a tener que aguantar.</p>
          <ButtonLink href={buildWhatsAppUrl()} external size="lg" className="mt-8 text-center leading-snug">
            <FaWhatsapp aria-hidden="true" className="size-6 shrink-0" />
            Pedir inspección por WhatsApp
          </ButtonLink>
        </div>

        <div>
          <table className="w-full border-separate border-spacing-0 text-left">
            <caption className="sr-only">Comparación entre una fumigación tradicional y el servicio de Fumigaciones Posadas</caption>
            
            <thead>
              <tr>
                <th scope="col" className="w-[26%] pb-4 md:w-[24%]">
                  <span className="sr-only">Aspecto</span>
                </th>
                <th scope="col" className="font-heading w-[37%] px-2 pt-4 pb-3 align-bottom text-sm leading-tight font-bold tracking-[0.03em] text-ink-muted uppercase sm:px-3 sm:text-base md:w-[34%] md:px-5 md:pt-5 md:pb-4 md:align-middle md:text-lg md:leading-normal">
                  Fumigación tradicional
                </th>
                <th scope="col" className="font-heading rounded-t-xl bg-navy-900 px-2 pt-4 pb-3 align-bottom text-sm font-bold tracking-[0.03em] text-white uppercase sm:px-3 sm:text-base md:px-5 md:pt-5 md:pb-4 md:align-middle md:text-lg">
                  Posadas
                </th>
              </tr>
            </thead>

            <tbody>
              {rows.map((row, index) => {
                const isLast = index === rows.length - 1;

                return (
                  <motion.tr key={row.aspect} {...rowMotion(index)}>
                    <th scope="row" className="border-t border-line py-3.5 pr-2 align-top text-[0.8rem] leading-snug font-semibold text-navy-900 sm:text-sm md:py-5 md:pr-4 md:text-base md:leading-normal">
                      {row.aspect}
                    </th>

                    <td className="border-t border-line px-2 py-3.5 align-top text-[0.8rem] leading-snug text-ink-muted sm:px-3 sm:text-sm md:px-5 md:py-5 md:text-base md:leading-normal">
                      <span className="flex items-start gap-1.5 md:gap-2.5">
                        <PiXBold aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-ink-muted/70 md:mt-1 md:size-4" />
                        {row.traditional}
                      </span>
                    </td>
                    
                    <td className={`border-t border-white/10 bg-navy-900 px-2 py-3.5 align-top text-[0.8rem] leading-snug font-medium text-white sm:px-3 sm:text-sm md:px-5 md:py-5 md:text-base md:leading-normal ${isLast ? "rounded-b-xl" : ""}`}>
                      <span className="flex items-start gap-1.5 md:gap-2.5">
                        <PiCheckBold aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-accent md:mt-1 md:size-4" />
                        {row.posadas}
                      </span>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
