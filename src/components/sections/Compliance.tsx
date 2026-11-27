"use client";

import { motion, useReducedMotion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa6";
import { PiCheckSquareFill } from "react-icons/pi";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { config } from "@/lib/config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const documents: string[] = [
  `Licencia Sanitaria vigente · ${config.license}`,
  "Productos registrados ante COFEPRIS",
  "Hojas de Datos de Seguridad (HDS)",
  "Fichas técnicas de los productos utilizados",
  "Registro REPSE",
  "Personal dado de alta en el IMSS",
  "Facturación",
  "Certificado de fumigación",
  "Reporte digital de cada servicio",
];

const easeOut = [0.16, 1, 0.3, 1] as const;

export const Compliance = () => {
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section id="cumplimiento" aria-labelledby="compliance-title" className="overflow-hidden bg-navy-900 py-20 text-white md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <h2 id="compliance-title" className="font-display text-5xl leading-[1.02] font-black uppercase md:text-6xl">
            Los papeles que te pide tu auditor, en una sola carpeta
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-navy-100">Para restaurantes, plantas y empresas que necesitan comprobar el control de plagas.</p>
          <ButtonLink href={buildWhatsAppUrl("Hola, quiero agendar mi inspección para mi empresa.")} external size="lg" className="mt-9 text-center leading-snug">
            <FaWhatsapp aria-hidden="true" className="size-6 shrink-0" />
            Pedir inspección por WhatsApp
          </ButtonLink>
        </div>

        <div className="relative">
          <div className="relative rounded-xl bg-paper text-ink shadow-[0_32px_64px_-24px_rgb(5_10_20/0.7)] lg:rotate-[0.6deg]">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b-2 border-navy-900 px-6 pt-6 pb-4 md:px-9 md:pt-8">
              <p className="font-display text-2xl font-black text-navy-900 uppercase md:text-3xl">Carpeta técnica</p>
            </div>

            <div className="px-6 pt-7 pb-20 md:px-9 md:py-9">
              <h3 className="font-heading text-sm font-bold tracking-[0.08em] text-ink-muted uppercase">Contamos con</h3>
              <ul className="mt-3 grid md:grid-cols-2 md:gap-x-8">
                {documents.map((item, index) => (
                  <li key={item} className="flex items-start gap-3 border-b border-line py-3">
                    <motion.span
                      initial={shouldReduceMotion ? false : { scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 1 }}
                      transition={{ delay: 0.2 + index * 0.07, duration: 0.35, ease: easeOut }}
                      className="mt-0.5 shrink-0"
                    >
                      <PiCheckSquareFill aria-hidden="true" className="size-5 text-accent-ink" />
                    </motion.span>
                    <span className="font-medium text-navy-900">{item.includes(config.license) ? <>Licencia Sanitaria vigente · <span className="whitespace-nowrap">{config.license}</span></> : item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
